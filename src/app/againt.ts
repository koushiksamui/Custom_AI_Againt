import { HARNESS_PROMPT } from "./config.js";
import type { ITool, IMessage } from "../types/types.js";
import OpenAI from "openai";

// Builder class: helps create an Againt instance step by step.
export class AgaintBuilder {
    // The instruction text for the agent.
    public instruction: string | undefined;

    // A list of tools available to the agent.
    public tools: ITool[];

    constructor() {
        // Start with an empty tools list.
        this.tools = [];
    }

    public setInstruction(instruction: string) {
        this.instruction = instruction;
        return this;
    }

    public tool(tool: ITool) {
        this.tools.push(tool);
        return this;
    }

    public build() {
        return new Againt(this);
    }

}

export class Againt {
    private instruction: string | undefined;
    private messages: IMessage[] = [];
    private toolMap: Map<string, ITool>;
    private openai: OpenAI;

    private MAX_LOOP = 30;

    constructor(builder: AgaintBuilder) {
        this.toolMap = new Map();
        this.openai = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY || ""
        });
        this.instruction = `
            ${HARNESS_PROMPT} \n\n

            System Prompt: ${builder.instruction}

            Available Tools: ${builder.tools.map(tool => JSON.stringify({
            functionName: tool.name,
            description: tool.description,
            documentation: tool.documentation
        })).join('\n')}
            `
        this.messages = [];
        // Populate the toolMap with tools from the builder.
        for (const tool of builder.tools) {
            this.toolMap.set(tool.name, tool);
        }

    }

    static builder(): AgaintBuilder {
        return new AgaintBuilder();
    }

    public async run(query: string) {
        // Add user's query at the beginning of the messages.
        this.messages.push({ role: "user", content: query });

        for (let i = 0; i < this.MAX_LOOP; i++) {
            // Call the OpenAI API with the current messages.
            const response = await this.openai.chat.completions.create({
                model: "gpt-4o-mini",
                messages: [
                    { role: "system", content: this.instruction || "" },
                    ...this.messages.map(msg => ({ role: msg.role, content: msg.content })),
                ],
            });
            const responseMessage: string = response.choices[0]?.message.content as string;

            // Add the response message to the messages.
            this.messages.push({ role: "assistant", content: responseMessage || "" });

            // parse the response to JSON Object.
            const parsedResult = JSON.parse(responseMessage);
            console.log("Parsed Result: ", parsedResult);

            if (parsedResult.step === "FINAL_OUTPUT") {
                // If the step is "FINAL_OUTPUT", return the messages.
                return this.messages;
            }

            if (parsedResult.step === "TOOL_EXECUTION") {
                const tool = this.toolMap.get(parsedResult.tool_function);
                if (tool) {
                    const toolResult = await tool.execute(parsedResult.tool_input);
                    this.messages.push({ role: "system", content: `Tool ${parsedResult.tool_function} executed with result: ${JSON.stringify(toolResult)}` });
                    continue;
                } else {
                    this.messages.push({ role: "system", content: `Tool ${parsedResult.tool_function} not found.` });
                    continue;
                }
            }
        }
    }
}