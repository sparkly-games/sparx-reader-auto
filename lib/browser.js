const puppeteer = require("puppeteer");

/**
 * Creates a new Puppeteer browser instance.
 *
 * @param {object} props - Puppeteer launch options.
 * @param {boolean} [props.headless=false] - Run browser in headless mode.
 * @param {object} [props.defaultViewport] - Browser viewport settings.
 * @param {string} [props.userDataDir] - Path to persistent browser profile.
 * @returns {Promise<import("puppeteer").Browser>}
 */
const newBrowserInstance = async (props = {}) => {
  return await puppeteer.launch(props);
};

/**
 * Creates a new page and navigates to a URL.
 *
 * @param {import("puppeteer").Browser} browser
 * @param {string} url
 * @param {object} [options]
 * @returns {Promise<import("puppeteer").Page>}
 */
const goToPage = async (browser, url, options = {}) => {
  const page = await browser.newPage();

  await page.goto(url, {
    waitUntil: "networkidle2",
    timeout: 30000,
    ...options,
  });

  return page;
};

/**
 * Gets the title of a page.
 *
 * @param {import("puppeteer").Page} page
 * @returns {Promise<string>}
 */
const getTitle = async (page) => {
  return await page.title();
};

/**
 * Waits for a URL redirect condition.
 *
 * Useful for login flows or post-auth navigation.
 *
 * @param {import("puppeteer").Page} page
 * @param {Function} predicate - Function that returns true when redirect is complete.
 * @param {number} [timeout=0] - 0 = wait forever
 * @returns {Promise<void>}
 */
const waitForRedirect = async (page, predicate, timeout = 0) => {
  await page.waitForFunction(predicate, { timeout });
};

/**
 * Simple redirect helper (forces navigation).
 *
 * @param {import("puppeteer").Page} page
 * @param {string} url
 * @returns {Promise<void>}
 */
const redirect = async (page, url) => {
  await page.goto(url, {
    waitUntil: "networkidle2",
  });
};

/**
 * 
 * @param {import("puppeteer").page} page 
 * @param {string} selector
 * @returns {Promise<void>} 
 */

const clickElement = async (page, selector) => {
  await page.waitForSelector(selector, { timeout: 30000 });
  await page.click(selector);
};

module.exports = {
  newBrowserInstance,
  goToPage,
  getTitle,
  redirect,
  waitForRedirect,
  clickElement,
};