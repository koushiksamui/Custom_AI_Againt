import { Againt } from './app/againt.js';
import type { ITool } from './types/types.js';
import { config } from 'dotenv';
import axios from 'axios';
import readline from 'node:readline';

config({ path: '.env.local' });


const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const weatherTool: ITool = {
    name: 'WeatherTool',
    description: 'Provides weather information for a given location.',
    documentation: 'Use this tool to get the current weather conditions and forecasts.',
    execute: async (input: string ) => {
        // Simulate fetching weather data (in a real scenario, you would call an API)
        // Fetch JSON weather data from wttr.in
        const response = await axios.get(`https://wttr.in/${encodeURIComponent(input)}?format=j1`, {
            timeout: 5000 // 5 seconds timeout
        });
        console.log(`Weather data for ${input}:`, response.data);
        return response.data;
    }
};

async function init() {
    const againt: Againt = Againt.builder()
        .setInstruction('You are a helpful assistant.')
        .tool(weatherTool)
        .build();
    let input = "";
    while (input.toLowerCase() !== "exit") {
        input = await new Promise<string>(resolve => {
            rl.question('ask me anything (type "exit" to quit): ', (answer: string) => {
                resolve(answer);
            });
        });
        if (input.toLowerCase() !== "exit") {
            await againt.run(input);
        }
    }
    rl.close();
}
init();