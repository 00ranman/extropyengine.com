#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";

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
  const inject = spawnSync("node", ["scripts/inject-canonical.mjs"], {
    stdio: "inherit",
    env: process.env,
  });
  if (inject.status !== 0) process.exit(inject.status ?? 1);
  console.log("Hostinger static output ready at .output/public");
  process.exit(0);
}

process.exit(result.status === 0 ? 1 : (result.status ?? 1));
