export interface IMessage {
    role: 'user' | 'assistant' | 'developer' | 'system';
    content: string;
}
export interface ITool {
    name: string;
    description: string;
    documentation: string;
    execute: (input: any) => Promise<any>;
}
//# sourceMappingURL=types.d.ts.map