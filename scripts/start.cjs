// Startup file for GO54 (DirectAdmin → Setup Node.js App → "Application startup file": start.cjs).
// Loads the private settings in ~/asikem-data/.env (kept outside the app folder, so deploys never
// touch it and no secrets live in the control panel), then starts the Next.js server.
const fs = require("fs");
const os = require("os");
const path = require("path");

const file = process.env.ASIKEM_ENV_FILE || path.join(os.homedir(), "asikem-data", ".env");
if (fs.existsSync(file)) {
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, "$2");
  }
} else {
  console.warn(`[asikem] settings file not found: ${file}`);
}

require("./server.js");
