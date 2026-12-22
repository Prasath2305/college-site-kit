// Checks that this computer has everything a run needs. Changes nothing. Usage: node doctor.mjs
import { execSync } from "node:child_process";
import { existsSync } from "node:fs";

const run = (c) => {
  try {
    return execSync(c, { stdio: ["ignore", "pipe", "pipe"], timeout: 30000 }).toString().trim();
  } catch {
    return null;
  }
};
const missing = [];
const say = (ok, name, detail, cure) => {
  console.log(`${ok ? "ok     " : "MISSING"} ${name}${detail ? `: ${detail}` : ""}`);
  if (!ok) missing.push(`${name}: ${cure}`);
};

const [major, minor] = process.versions.node.split(".").map(Number);
say(major > 20 || (major === 20 && minor >= 9), "Node.js 20.9 or newer", process.version, "install the LTS version from https://nodejs.org");
const git = run("git --version");
say(git, "Git", git, "install from https://git-scm.com");
const email = run("git config --global user.email");
say(email, "Git name and email", email && "set", 'git config --global user.name "Your Name"  and  git config --global user.email "the email on your GitHub account"');
const gh = run("gh --version");
say(gh, "GitHub CLI", gh?.split("\n")[0], "install from https://cli.github.com");
const user = gh && run("gh api user --jq .login");
say(user, "GitHub login", user, "gh auth login");
const vercel = run("vercel --version");
say(vercel, "Vercel CLI", vercel?.split("\n").pop(), "npm install -g vercel");
const who = vercel && run("vercel whoami");
say(who, "Vercel login", who?.split("\n").pop(), "vercel login   (choose Continue with GitHub, with the same GitHub account)");
const env = process.env;
const browsers = [
  ...[env.PROGRAMFILES, env["PROGRAMFILES(X86)"], env.LOCALAPPDATA].filter(Boolean).flatMap((d) => [`${d}\\Google\\Chrome\\Application\\chrome.exe`, `${d}\\Microsoft\\Edge\\Application\\msedge.exe`]),
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/opt/google/chrome/chrome",
  "/opt/microsoft/msedge/msedge",
];
say(browsers.some(existsSync), "Chrome or Edge", "", "install Google Chrome");

console.log(missing.length ? `\nTo do:\n- ${missing.join("\n- ")}` : "\nThis computer is ready.");
process.exitCode = missing.length ? 1 : 0;
