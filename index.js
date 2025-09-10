import 'dotenv/config';
import { Agent, run } from '@openai/agents';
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




// creating agent 
const agent = new Agent({
    name: "Browser Automation Agent",
    instructions: AGENT_INSTRUCTIONS,
    model: "gpt-4.1-mini",
    tools: [openBrowser,closeBrowser,openUrl,pageScreenshot,fillByPlaceholder,fillByCssSelector,pressKey,scrapeHtml]
});



async function chatWithAgent(userQuery) {
const response = await run(agent, userQuery);
  console.log(response.history)
  console.log(response.finalOutput)
}


chatWithAgent(`
    1.Go to ui.chaicode.com
    2.Locate the authentication form automatically get its URL and open it on another page
    3.Fill in the necessary details like First name: Shashwath, Second name: Bhaskar, email: bhaskarshashwath@gmail.com, password : test@1234 and rewrite the same for confirm password
    4.Click the action/submit button or press Enter
    `);