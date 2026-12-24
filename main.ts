// Boost X entry program for boost-x-daily-20261223-2000.
// Copies POSTS.json (the list of quote-post URLs) to the output directory.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Validate the post list before copying: 1 to 4 x.com status URLs.
const sourcePath = join(botDir, "POSTS.json");
const parsed = JSON.parse(readFileSync(sourcePath, "utf8"));
if (!Array.isArray(parsed.posts) || parsed.posts.length > 4) {
  throw new Error("POSTS.json must hold a posts list of at most 4 URLs");
}
for (const url of parsed.posts) {
  if (!/^https:\/\/(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(url)) {
    throw new Error(`not an X status URL: ${url}`);
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, "POSTS.json"));
