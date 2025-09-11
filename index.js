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
    clickElement,
  getDOMElement
} from "./src/tools/definations/playwrightTools.js" // al playwright tools
import { AGENT_INSTRUCTIONS } from './src/prompts/browser_automation.js';




// creating agent 
const agent = new Agent({
    name: "Browser Automation Agent",
    instructions: AGENT_INSTRUCTIONS,
    model: "gpt-4.1",
    tools: [openBrowser,closeBrowser,openUrl,pageScreenshot,fillByPlaceholder,fillByCssSelector,pressKey,scrapeHtml, clickElement,getDOMElement]
});



async function chatWithAgent(userQuery) {
const response = await run(agent, userQuery);
  console.log(response.history)
  console.log(response.finalOutput)
}


chatWithAgent(`
    1.Go to mvnrepository.com.
    2.Search for javax api.
    3. Open the first result.
    4.Select the latest version.
    5. Download the jar file.
    `);