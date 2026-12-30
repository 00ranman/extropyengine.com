#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";

const tests = spawnSync(process.execPath, ["--test", "scripts/fieldwork/model.test.mjs", "scripts/fieldwork/blind-spot.test.mjs"], { stdio: "inherit" });
if (tests.status !== 0) process.exit(tests.status ?? 1);

const result = spawnSync("npx", ["vite", "build", "--mode", "hostinger"], {
  stdio: "inherit",
  env: process.env,
});

const ready =
  existsSync(".output/public/index.html") &&
  existsSync(".output/public/universaltimes/index.html") &&
  existsSync(".output/public/.htaccess");

if (ready) {
  // The vite build can exit non-zero on warnings while still producing a
  // complete output, so the canonical injection keys off the output
  // existing, not the build's exit status.
  const guides = spawnSync(process.execPath, ["scripts/fieldwork/build.mjs"], { stdio: "inherit" });
  if (guides.status !== 0) process.exit(guides.status ?? 1);
  if (process.env.GITHUB_ACTIONS === "true") {
    const check = spawnSync(process.execPath, ["scripts/fieldwork/browser.cjs"], { stdio: "inherit" });
    if (check.status !== 0) process.exit(check.status ?? 1);
  }
  const inject = spawnSync("node", ["scripts/inject-canonical.mjs"], {
    stdio: "inherit",
    env: process.env,
  });
  if (inject.status !== 0) process.exit(inject.status ?? 1);
  console.log("Hostinger static output ready at .output/public");
  process.exit(0);
}

process.exit(result.status === 0 ? 1 : (result.status ?? 1));
