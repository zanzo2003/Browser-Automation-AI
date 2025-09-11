import { chromium } from "playwright";
import { z } from 'zod';
import fs from "fs-extra";
import path from "path";
import { buffer } from "stream/consumers";



// start helper function
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}



async function saveFile(base64Data){
  try {
    const dir = path.join(process.cwd(), 'screenshots');
    await fs.ensureDir(dir);  // checking if screenshots dir exsists

    const filePath = path.join(dir, `screenshot_${Date.now()}.png`);

    await fs.writeFile(filePath, Buffer.from(base64Data, "base64"));
    console.log(`Screenshot saved to ${filePath}`);
    return 'Screenshot saved to ' + filePath;

  } catch (error) {
    console.log('Error saving screenshot : ', error);
    return 'Error saving screenshot : ' + error.message;
  }
}

// end helps functions

// this function opens browser
export async function open_browser() {
  try {
    await sleep(3000);
    const chromeBrowser = await chromium.launch({
      headless: false,
      slowMo: 50,
      channel: "chrome",
      args: ["--start-fullscreen"]
    });
    console.log("Browser opened");
    return chromeBrowser;
  } catch (error) {
    console.log("Error opening browser : ", error);
    return `Error opening browser` + error.message;
  }
}


// this function opens particular page/tab in the browser with the URL passed
export async function open_url(url, browser) {
  try {
    await sleep(3000);
    const page = await browser.newPage();
    await page.goto(url);
    console.log(
      `Successfully opened ${url} in the browser ${JSON.stringify(browser)}`
    );
    return page;
  } catch (error) {
    console.log("Error opening page : ", error);
    return 'Error opening page : ' + error.message;

  }
}



// this function takes a screenshot of a page and return the base64 of the image
export async function page_screenshot(page) {
  try {
    await page.waitForLoadState("domcontentloaded");
    const pageScreenshot = await page.screenshot({encoding: 'base64' });
    return await saveFile(pageScreenshot);
  } catch (error) {
    console.log('Error taking screenshot : ', error);
    return 'Error taking screenshot : ' + error.message;
  }
}



// types data like human based on placeholder
export async function fill_by_placeholder(page, placeholder, dataToFill) {
  try {
    await page.waitForLoadState("domcontentloaded");
    const element = await page.getByPlaceholder(placeholder).type(dataToFill, { delay: 300 });
    if (element == '' || element == undefined || element == null) {
      return "Placeholder not found, Please use different tool or placeholder"
    }
    console.log(`Data Filled in placeholder : ${placeholder} - data : ${dataToFill}`);
    return element;
  } catch (error) {
    console.log('Error in filling plcaeholder : ', error);
    return 'Error in filling plcaeholder : ' + error.message;
  }
}

// types data like human based on css selectos
export async function fill_by_css_selector(page, selector, dataToFill) {
  try {
    
    const element = await page.locator(selector).type(dataToFill, { delay: 300 });
    if (element == '' || element == z.undefined() || element == z.null()) {
      return "Selector not found, Please use different tool or Selector"
    }
    console.log(`Data Filled in selector : ${selector} - data : ${dataToFill}`);
    return element;
  } catch (error) {
    console.log('Error in filling selector : ', error);
    return 'Error in filling selector : ' + error.message;
  }
}



// press key strokes
export async function press_key(page, keys) {
  try {
    await sleep(3000);
    const response = await page.keyboard.press(keys);
    console.log(`${keys} pressed `)
    return `Key pressed : ${response}`;
  } catch (error) {
    console.log("Error pressing keyes : ", error);
    return 'Error pressing keys : ' + error.message;
  }
}



// get html content of the page
export async function scrape_html(page) {

  try {
    await page.waitForLoadState("domcontentloaded");
    await sleep(3000);
    const htmlContent = await page.content();
    console.log(`HTML content of the page ${htmlContent}`);
    return htmlContent;
  } catch (error) {
    console.log(`Error scraping HTML ${error}`);
    return 'Error scraping HTML : ' + error.message;
  }
}


// this function is used to close the browser
export async function close_browser(browser) {
  try {
    await sleep(3000);
    await browser.close();
    console.log(`Browser closed successfully`);
    return `Browser closed successfully`;
  } catch (error) {
    console.log("Error closing browser : ", error);
    return 'Error closing browser: ' + error.message;
  }
}

// click by role 

export async function click_element(page, target) {

  try {
    // Try to find by role (button)
    await page.waitForLoadState("domcontentloaded");
    await sleep(3000);
    let locator = page.getByRole("button", { name: new RegExp(target, "i") });
    if (await locator.count() > 0) {
      await locator.first().click();
      console.log(`Clicked button with text: ${target}`);
      return `Successfully clicked button with text: ${target}`;
    }

    // Try to find by role (link)
    locator = page.getByRole("link", { name: new RegExp(target, "i") });
    if (await locator.count() > 0) {
      await locator.first().click();
      console.log(`Clicked link with text: ${target}`);
      return `Successfully clicked link with text: ${target}`;
    }

    // Fallback to general text
    locator = page.getByText(new RegExp(`^${target}$`, "i"));
    if (await locator.count() > 0) {
      await locator.first().click();
      console.log(`Clicked element with text: ${target}`);
      return `Successfully clicked element with text: ${target}`;
    }

    // Fallback to CSS selector
    locator = page.locator(target);
    if (await locator.count() > 0) {
      await locator.first().click();
      console.log(`Clicked CSS selector: ${target}`);
      return `Successfully clicked CSS selector: ${target}`;
    }

    console.log(`No element found for: ${target}`);
    return `Error: No element found for target "${target}".`;
  } catch (error) {
    console.log('Error clicking element : ', error);
    return 'Error performing click' + error.message;
  }
}


// extract DOM elements

export async function extract_dom_elements(page) {
  await page.waitForLoadState("domcontentloaded");
  await sleep(3000);
  const elements = await page.evaluate(() => {
    const interactiveElements = [];
    document
      .querySelectorAll("a, button, input[type=submit], input[type=button], [role='button'], [role='link']")
      .forEach((el) => {
        // Filter out non-visible elements
        if (el.offsetWidth > 0 && el.offsetHeight > 0) {
          interactiveElements.push({
            text: el.innerText || el.value || el.getAttribute('aria-label') || "",
            selector: el.tagName.toLowerCase() + (el.id ? `#${el.id}` : ""),
          });
        }
      });
    return interactiveElements;
  });
  console.log("DOM elements extracted: ", elements);  
  return elements;
}