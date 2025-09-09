import { chromium } from "playwright";
import { z } from 'zod';


// this function opens browser
export async function open_browser() {
  try {
    const chromeBrowser = await chromium.launch({
      headless: false,
      slowMo: 50,
      channel: "chrome" ,
      args: ["--start-fullscreen"]
    });
    console.log("Browser opened");
    return chromeBrowser;
  } catch (error) {
    console.log("Error opening browser : ", error);
    return `Error opening browser`;
  }
}


// this function opens particular page/tab in the browser with the URL passed
export async function open_url(url, browser) {
  try {
    const page = await browser.newPage();
    await page.goto(url);
    console.log(
      `Successfully opened ${url} in the browser ${JSON.stringify(browser)}`
    );
    return page;
  } catch (error) {
    console.log("Error opening page : ", error);

  }
}



// this function takes a screenshot of a page and return the base64 of the image
export async function page_screenshot( page ){
    try {
        await page.waitForLoadState("domcontentloaded");
        const pageScreenshot = await page.screenshot({encoding: "base64"})
        console.log(`Base64 screenshot of the ${JSON.stringify(page)}: ${pageScreenshot.toString('base64')}`);
        return pageScreenshot;
    } catch (error) {
        console.log('Error taking screenshot : ', error);
    }
}



// types data like human based on placeholder
export async function fill_by_placeholder( page, placeholder, dataToFill){
    try {
        await page.waitForLoadState("domcontentloaded");
        const element = await page.getByPlaceholder(placeholder).type(dataToFill, { delay: 100 });
        if(element == '' || element == undefined || element == null) {
          return "Placeholder not found, Please use different tool or placeholder"
        }
        console.log(`Data Filled in placeholder : ${placeholder} - data : ${dataToFill}`);
        return element;
    } catch (error) {
        console.log('Error in filling plcaeholder : ', error);
        return 'Error in filling plcaeholder : ' + error;
    }
}

// types data like human based on css selectos
export async function fill_by_css_selector( page , selector, dataToFill){
    try {
        const element = await page.locator(selector).type(dataToFill, { delay: 100 });
        if(element == '' || element == z.undefined() || element == z.null()){
          return "Selector not found, Please use different tool or Selector"
        }
        console.log(`Data Filled in selector : ${placeholder} - data : ${dataToFill}`);
        return element;
    } catch (error) {
        console.log('Error in filling selector : ', error);
        return 'Error in filling selector : ' + error;
    }
}



// press key strokes
export async function press_key( page, keys ){
    try {
        const response = await page.keyboard.press(keys);
        console.log(`${keys} pressed `)
        return `Key pressed : ${response}`;
    } catch (error) {
        console.log("Error pressing keyes : ", error);
        return 'Error pressing keys : '+ error;
    }
}



// get html content of the page
export async function scrape_html( page ){

   try {
        const htmlContent = await page.content();
        console.log(`HTML content of the page ${htmlContent}`);
        return htmlContent;
   } catch (error) {
        console.log(`Error scraping HTML ${error}`);
        return 'Error scraping HTML : '+ error;
   }
}


// this function is used to close the browser
export async function close_browser(browser) {
  try {
    await browser.close();
    console.log(`Browser closed successfully`);
    return `Browser closed successfully`;
  } catch (error) {
    console.log("Error closing browser : ", error);
    return 'Error closing browser'
  }
}
