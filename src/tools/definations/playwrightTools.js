import { tool } from "@openai/agents";
import { z } from "zod";

import {
  open_browser,
  close_browser,
  open_url,
  page_screenshot,
  fill_by_placeholder,
  fill_by_css_selector,
  press_key,
  scrape_html,
} from "../functions/playwrightFunctions.js";

// ---- State management ----
let browser = null;
let page = null;

// ---- Tool definitions ----

// Open Browser
export const openBrowser = tool({
  name: "open_browser",
  description: "Opens a Chrome browser instance. No input required. Must be called before any other browser actions.",
  parameters: z.object({}),
  async execute() {
    browser = await open_browser();
    return "Browser opened successfully";
  },
});

// Close Browser
export const closeBrowser = tool({
  name: "close_browser",
  description: "Closes the currently active browser instance. No input required. Use this after finishing all tasks.",
  parameters: z.object({}),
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
  parameters: z.object({
    url: z.string().url(),
  }),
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
  parameters: z.object({}),
  async execute() {
    if (!page) return "Please open a page first";
    return await page_screenshot(page);
  },
});

// Fill by Placeholder
export const fillByPlaceholder = tool({
  name: "fill_by_placeholder",
  description: "Types text into an input field identified by its placeholder attribute. Input: { placeholder: string, value: string }.",
  parameters: z.object({
    placeholder: z.string().describe("The placeholder text of the input field (e.g. 'Email', 'Password')"),
    value: z.string().describe("The text to type into the field"),
  }),
  async execute({ placeholder, value }) {
    if (!page) return "Please open a page first";
    return await fill_by_placeholder(page, placeholder, value);
  },
});

// Fill by CSS Selector
export const fillByCssSelector = tool({
  name: "fill_by_css_selector",
  description: "Types text into an input field using a CSS selector. Input: { selector: string, value: string }.",
  parameters: z.object({
    selector: z.string().describe("A valid CSS selector to locate the input field (e.g. '#username', '.form input[name=email]')"),
    value: z.string().describe("The text to type into the field"),
  }),
  async execute({ selector, value }) {
    if (!page) return "Please open a page first";
    return await fill_by_css_selector(page, selector, value);
  },
});

// Press Key
export const pressKey = tool({
  name: "press_key",
  description: "Simulates pressing a keyboard key on the current page. Input: { key: string }. Example: { key: 'Enter' } or { key: 'Tab' }.",
  parameters: z.object({
    key: z.string().describe("The key to press, e.g. 'Enter', 'Tab', 'ArrowDown', 'Escape'"),
  }),
  async execute({ key }) {
    if (!page) return "Please open a page first";
    return await press_key(page, key);
  },
});

// Scrape HTML
export const scrapeHtml = tool({
  name: "scrape_html",
  description: "Extracts and returns the full HTML content of the current page. No input required.",
  parameters: z.object({}),
  async execute() {
    if (!page) return "Please open a page first";
    return await scrape_html(page);
  },
});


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
];
