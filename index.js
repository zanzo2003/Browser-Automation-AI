import 'dotenv/config';
import OpenAI from "openai";
import { Agent, OpenAIProvider, Runner, setDefaultOpenAIClient, tool, setOpenAIAPI } from '@openai/agents';
import {
    openBrowser,
    closeBrowser,
    openUrl,
    pageScreenshot,
    fillByPlaceholder,
    fillByCssSelector,
    pressKey,
    scrapeHtml,
} from "./src/tools/definations/playwrightTools.js" // al playwright tools
import { AGENT_INSTRUCTIONS } from './src/prompts/browser_automation.js';


// create openai client for gemini (not needed when using openai api itself)
const client = new OpenAI({
    apiKey: process.env.GOOGLE_API_KEY,
    baseURL: process.env.GENAI_BASE_URI
});


// create openai provider (N.A for openai api)
const modelProvider = new OpenAIProvider({
    openAIClient: client
});


setDefaultOpenAIClient(modelProvider);
setOpenAIAPI("chat_completions");



// creating agent 
const agent = new Agent({
    name: "Browser Automation Agent",
    instructions: AGENT_INSTRUCTIONS,
     model: 'gemini-2.5-flash',
     tools: [openBrowser,closeBrowser,openUrl,pageScreenshot,fillByPlaceholder,fillByCssSelector,pressKey,scrapeHtml]
});



const runner = new Runner({ modelProvider })
async function chatWithAgent(userQuery) {
  const response = await runner.run(agent, userQuery);
  console.log(response.history)
  console.log(response.finalOutput)
}


chatWithAgent(`Go to youtube.com, search for funny videos and play the 2nd video, dont close the browser`);