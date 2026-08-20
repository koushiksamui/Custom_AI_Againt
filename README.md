# Againt AI

Againt AI is a lightweight TypeScript-based agent framework that uses the OpenAI API to run a conversational assistant with tool support. The project currently includes a sample WeatherTool and an interactive CLI loop so you can ask questions and let the agent decide whether to use tools before answering.

## Features

- OpenAI-powered chat agent
- Tool-based execution pattern
- Builder pattern for creating agent instances
- Simple terminal-based interface
- Example weather tool integration via wttr.in

## Project Structure

```text
againt-AI/
├── src/
│   ├── app/
│   │   ├── againt.ts
│   │   ├── config.ts
│   │   └── ...
│   ├── types/
│   │   └── types.ts
│   └── index.ts
├── package.json
├── tsconfig.json
├── .env.local
└── README.md
```

## Prerequisites

- Node.js 18+
- npm
- An OpenAI API key

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env.local` file in the project root with your API key:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

3. Build the project:

```bash
npm run build
```

4. Start the application:

```bash
npm start
```

## Usage

After starting the app, you will be prompted in the terminal:

```text
ask me anything (type "exit" to quit):
```

You can ask the agent questions like:

- What is the weather in Goa?
- Explain the best way to solve this problem step by step.
- Tell me how this agent uses tools.

Type `exit` to close the program.

## How It Works

The application creates an `Againt` instance using the builder pattern, attaches one or more tools, and sends prompts through the OpenAI chat completions API. The model is instructed to follow a pipeline of:

- INITIAL
- THINK
- TOOL_EXECUTION
- ANALYSE
- FINAL_OUTPUT

When a tool is needed, the agent returns a structured JSON response that is parsed and executed by the app.

## Main Files

- `src/index.ts` — entry point and interactive CLI flow
- `src/app/againt.ts` — agent logic and tool execution engine
- `src/app/config.ts` — system prompt and agent harness instructions
- `src/types/types.ts` — shared message and tool interfaces

## Notes

- The weather tool uses the public `wttr.in` API for demonstration purposes.
- This project is intentionally lightweight and meant to serve as a foundation for building more advanced AI agents with custom tools.
- If you want to add more tools, define a new object matching the `ITool` interface and register it with `Againt.builder().tool(...)`.

## License

This project uses the ISC license as defined in the package configuration.
