
import { tool } from "@openai/agents";

import {
  open_browser,
  close_browser,
  open_url,
  page_screenshot,
  fill_by_placeholder,
  fill_by_css_selector,
  press_key,
  scrape_html,
  click_element,
  extract_dom_elements
} from "../functions/playwrightFunctions.js";

// ---- State management ----
let browser = null;
let page = null;

// ---- Tool definitions ----

// Open Browser
export const openBrowser = tool({
  name: "open_browser",
  description: "Opens a Chrome browser instance. No input required. Must be called before any other browser actions.",
  parameters: {
    type: "object",
    properties: {},
    additionalProperties: false, // ✅ required
  },
  async execute() {
    browser = await open_browser();
    return "Browser opened successfully";
  },
});

// Close Browser
export const closeBrowser = tool({
  name: "close_browser",
  description: "Closes the currently active browser instance. No input required. Use this after finishing all tasks.",
  parameters: {
    type: "object",
    properties: {},
    additionalProperties: false,
  },
  async execute() {
    if (!browser) return "No browser is open";
    const result = await close_browser(browser);
    browser = null;
    page = null;
    return result;
  },
});

// Open URL
export const openUrl = tool({
  name: "open_url",
  description: "Opens a new page/tab in the current browser. Input: { url: string } where url must be a valid https:// or http:// link.",
  parameters: {
    type: "object",
    properties: {
      url: {
        type: "string",
        description: "The URL to open (must start with http:// or https://)",
        pattern: "^(http|https)://.*$",
      },
    },
    required: ["url"],
    additionalProperties: false,
  },
  async execute({ url }) {
    if (!browser) return "Please open the browser first";
    page = await open_url(url, browser);
    return `Opened ${url}`;
  },
});

// Page Screenshot
export const pageScreenshot = tool({
  name: "page_screenshot",
  description: "Takes a screenshot of the current page. No input required. Returns the screenshot as a Base64 encoded string.",
  parameters: {
    type: "object",
    properties: {},
    additionalProperties: false,
  },
  async execute() {
    if (!page) return "Please open a page first";
    return await page_screenshot(page);
  },
});

// Fill by Placeholder
export const fillByPlaceholder = tool({
  name: "fill_by_placeholder",
  description: "Types text into an input field identified by its placeholder attribute. For using placeholder always verify the real plceholder value by the HTML or by processing screenshot",
  parameters: {
    type: "object",
    properties: {
      placeholder: {
        type: "string",
        description: "The placeholder text of the input field",
      },
      value: {
        type: "string",
        description: "The text to type into the field",
      },
    },
    required: ["placeholder", "value"],
    additionalProperties: false,
  },
  needsApproval: true,
  async execute({ placeholder, value }) {
    if (!page) return "Please open a page first";
    return await fill_by_placeholder(page, placeholder, value);
  },
});

// Fill by CSS Selector
export const fillByCssSelector = tool({
  name: "fill_by_css_selector",
  description: "Types text into an input field using a CSS selector.",
  parameters: {
    type: "object",
    properties: {
      selector: {
        type: "string",
        description: "A valid CSS selector to locate the input field (e.g. '#username', '.form input[name=email]')",
      },
      value: {
        type: "string",
        description: "The text to type into the field",
      },
    },
    required: ["selector", "value"],
    additionalProperties: false,
  },
  async execute({ selector, value }) {
    if (!page) return "Please open a page first";
    return await fill_by_css_selector(page, selector, value);
  },
});

// Press Key
export const pressKey = tool({
  name: "press_key",
  description: "Simulates pressing a keyboard key on the current page. Example: { key: 'Enter' } or { key: 'Tab' }.",
  parameters: {
    type: "object",
    properties: {
      key: {
        type: "string",
        description: "The key to press, e.g. 'Enter', 'Tab', 'ArrowDown', 'Escape'",
      },
    },
    required: ["key"],
    additionalProperties: false,
  },
  async execute({ key }) {
    if (!page) return "Please open a page first";
    return await press_key(page, key);
  },
});

// Scrape HTML
export const scrapeHtml = tool({
  name: "scrape_html",
  description: "Extracts and returns the full HTML content of the current page. No input required.",
  parameters: {
    type: "object",
    properties: {},
    additionalProperties: false,
  },
  async execute() {
    if (!page) return "Please open a page first";
    return await scrape_html(page);
  },
});


// getByRole Tool
export const clickElement = tool({
  name: "click_element",
  description: "Clicks on an element. It first tries to find the element by its visible text or role, then falls back to a CSS selector.",
  parameters: {
    type: "object",
    properties: {
      target: {
        type: "string",
        description: "he text of the element or its CSS selector.",
      }
    },
    required: ["target"],
    additionalProperties: false,
  },
  async execute({ target }) {
    if (!page) return "Please open a page first";
    return await click_element(page, target);
  },
});



// get DOM elements
export const getDOMElement = tool({
  name: "get_dom_elements",
  description: "This tool extracts all visible interactive elements (like links, buttons, and inputs) from the current page’s DOM and returns their text and CSS selectors.",
  parameters: {
    type: "object",
    properties: {},
    additionalProperties: false,
  },
  async execute() {
    if(!page) return "Please open a page first";
    return await extract_dom_elements(page);
  },
})






// ---- Export all tools together ----
export const tools = [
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
];
