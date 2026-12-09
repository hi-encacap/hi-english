import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const settings = JSON.parse(
  readFileSync(new URL("../.claude/settings.json", import.meta.url), "utf8"),
);
const { repo, ref } = settings.extraKnownMarketplaces.daedalus.source;

function codex(...args) {
  execFileSync("codex", ["plugin", ...args], { stdio: "inherit" });
}

try {
  codex("marketplace", "add", repo, "--ref", ref);
  for (const [plugin, enabled] of Object.entries(settings.enabledPlugins)) {
    if (enabled) codex("add", plugin);
  }
} catch (error) {
  if (error.code === "ENOENT") {
    console.error("Install a Codex CLI with plugin support, then rerun npm run setup:daedalus.");
  }
  process.exitCode = 1;
}
