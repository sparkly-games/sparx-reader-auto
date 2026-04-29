const {
  newBrowserInstance,
  goToPage,
  getTitle,
  waitForRedirect,
} = require("./lib/browser");

const {
  exportReadableText,
} = require("./lib/exporter");

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

/**
 * Closes all existing tabs in the browser
 */
const closeAllTabs = async (browser) => {
  const pages = await browser.pages();

  for (const p of pages) {
    try {
      await p.close();
    } catch (e) { }
  }
};

/**
 * Waits for and clicks a button by visible text
 */
const clickByText = async (page, text) => {
  await page.waitForFunction((text) => {
    return [...document.querySelectorAll("button")].some(btn => {
      const label =
        btn.querySelector("div")?.innerText?.trim()?.toLowerCase() ||
        btn.innerText?.trim()?.toLowerCase();

      const aria = btn.getAttribute("aria-disabled");

      return label === text.toLowerCase() && aria !== "true";
    });
  }, {}, text);

  await page.evaluate((text) => {
    const btn = [...document.querySelectorAll("button")].find(b => {
      const label =
        b.querySelector("div")?.innerText?.trim()?.toLowerCase() ||
        b.innerText?.trim()?.toLowerCase();

      const aria = b.getAttribute("aria-disabled");

      return label === text.toLowerCase() && aria !== "true";
    });

    if (btn) {
      btn.scrollIntoView({ block: "center" });
      btn.click();
    }
  }, text);
};

(async () => {
  const browser = await newBrowserInstance({
    headless: false,
    defaultViewport: null,
    userDataDir: "./profile",
  });

  try {
    // ✅ CLOSE ALL EXISTING TABS FIRST
    await closeAllTabs(browser);

    // then open fresh page
    const page = await browser.newPage();
    await page.goto("https://reader.sparx-learning.com", {
      waitUntil: "networkidle2",
    });

    console.log("Page title:", await getTitle(page));
    await waitForRedirect(
      page,
      () => window.location.href.includes("/library"),
      0
    );
    await clickByText(page, "start reading");
    await page.waitForSelector(".scrollable", { timeout: 15000 });
    await sleep(200);
    await clickByText(page, "continue reading");
    await sleep(2000);
    await exportReadableText(page, {
      selector: ".scrollable",
      format: "txt",
      filename: "sparx-book.txt",
    });

    console.log("Done ✔");
  } catch (err) {
    console.error("Error:", err);
  } finally {
    await browser.close();
  }
})();