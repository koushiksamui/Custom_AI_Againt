import type { ITool, IMessage } from "../types/types.js";
export declare class AgaintBuilder {
    instruction: string | undefined;
    tools: ITool[];
    constructor();
    setInstruction(instruction: string): this;
    tool(tool: ITool): this;
    build(): Againt;
}
export declare class Againt {
    private instruction;
    private messages;
    private toolMap;
    private openai;
    private MAX_LOOP;
    constructor(builder: AgaintBuilder);
    static builder(): AgaintBuilder;
    run(query: string): Promise<IMessage[] | undefined>;
}
//# sourceMappingURL=againt.d.ts.map