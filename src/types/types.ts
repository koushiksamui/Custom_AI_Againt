// Defines the shape of a single message in the conversation.
export interface IMessage {
    role: 'user' | 'assistant' | 'developer' | 'system';
    content: string;
}

// Defines the shape of a tool that the agent can use.
export interface ITool {
    name: string;
    description: string;
    documentation: string;
    execute: (input: any) => Promise<any>;
}