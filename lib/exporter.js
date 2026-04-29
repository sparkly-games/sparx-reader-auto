const fs = require("fs");
const path = require("path");

const ensureDir = (dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
};

/**
 * Final polish pass:
 * - removes duplicate title
 * - normalises chapter headers
 * - fixes spacing
 */
const polishBookText = (text) => {
  const title = "The Canterville Ghost";

  // remove duplicate title occurrences
  let seenTitle = false;
  text = text.replace(new RegExp(`^${title}$`, "gm"), (m) => {
    if (seenTitle) return "";
    seenTitle = true;
    return m;
  });

  // normalize chapter headers
  text = text.replace(
    /\n#\s*(I|II|III|IV|V|VI|VII|VIII|IX|X)\s*\n/g,
    (m, roman) => `\n\n## Chapter ${roman}\n\n`
  );

  // clean spacing
  text = text.replace(/\n{3,}/g, "\n\n");

  return text.trim();
};

/**
 * Extract readable structured text from a scrollable reader page.
 *
 * @param {import("puppeteer").Page} page
 * @param {object} options
 * @param {string} options.selector - scroll container selector
 * @param {string} options.filename - output file name
 * @returns {Promise<string>} file path
 */
const exportReadableText = async (
  page,
  {
    selector = ".scrollable",
    filename = "book.txt",
  } = {}
) => {
  const exportDir = path.join(process.cwd(), "exports");
  ensureDir(exportDir);

  console.log("Extracting book content...");

  const rawBlocks = await page.evaluate((sel) => {
    const container = document.querySelector(sel);
    if (!container) return [];

    const nodes = container.querySelectorAll("h1, h2, h3, p, li");

    const seen = new Set();
    const output = [];

    for (const el of nodes) {
      let text = el.innerText?.trim();
      if (!text) continue;

      // normalize whitespace
      text = text.replace(/\s+/g, " ");

      // deduplicate repeated DOM clones
      if (seen.has(text)) continue;
      seen.add(text);

      output.push({
        tag: el.tagName,
        text,
      });
    }

    return output;
  }, selector);

  if (!rawBlocks.length) {
    throw new Error("No content found in selector: " + selector);
  }

  console.log(`Extracted ${rawBlocks.length} blocks`);

  /**
   * Build readable book text
   */
  let output = "";
  let lastWasTitle = false;

  for (const block of rawBlocks) {
    const { tag, text } = block;

    // Title cleanup
    if (text === "The Canterville Ghost") {
      if (lastWasTitle) continue;
      lastWasTitle = true;
      output += `\n${text}\n\n`;
      continue;
    }

    lastWasTitle = false;

    // Chapter detection (roman numerals)
    if (/^(I|II|III|IV|V|VI|VII|VIII|IX|X)$/.test(text)) {
      output += `\n\n# ${text}\n\n`;
      continue;
    }

    // Paragraphs
    if (tag === "P") {
      output += text + "\n\n";
    }

    // Lists
    else if (tag === "LI") {
      output += "- " + text + "\n";
    }

    // fallback
    else {
      output += text + "\n\n";
    }
  }

  /**
   * Final cleanup pass
   */
  output = polishBookText(output);

  const filePath = path.join(exportDir, filename);

  fs.writeFileSync(filePath, output, "utf-8");

  console.log("Book exported to:", filePath);

  return filePath;
};

module.exports = {
  exportReadableText,
};