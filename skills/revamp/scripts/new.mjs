// Copies the starter project and installs it. Usage: node new.mjs <folder-name>
// Uses the current folder when it is empty, otherwise makes a new folder inside it. Never overwrites anything.
import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const name = process.argv[2] ?? "";
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || name.length > 60) {
  console.error("Give a short name in lowercase letters, digits and hyphens, for example: sunrise-college-concept");
  process.exit(1);
}
const starter = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "assets", "starter");
const empty = readdirSync(process.cwd()).every((f) => [".git", ".claude", ".vscode", ".DS_Store"].includes(f));
const target = empty ? process.cwd() : path.join(process.cwd(), name);
if (!empty && existsSync(target)) {
  console.error(`${target} already exists. Choose another name, or carry on in that folder.`);
  process.exit(1);
}
mkdirSync(target, { recursive: true });
const skip = new Set(["node_modules", ".next", ".git", "research", "shots"]);
cpSync(starter, target, { recursive: true, force: false, filter: (from) => !path.relative(starter, from).split(path.sep).some((p) => skip.has(p)) });
renameSync(path.join(target, "gitignore"), path.join(target, ".gitignore"));
for (const f of ["package.json", "package-lock.json"]) {
  const file = path.join(target, f);
  writeFileSync(file, readFileSync(file, "utf8").replaceAll('"name": "college-site"', `"name": "${name}"`));
}
console.log(`Installing in ${target}`);
execSync("npm ci --no-audit --no-fund --loglevel=error", { cwd: target, stdio: "inherit" });
console.log(`\nReady: ${target}`);
