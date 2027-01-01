import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, realpathSync } from "node:fs";
import { resolve, sep } from "node:path";

const root = resolve(import.meta.dirname, "../..");
const { cwd, tool_name, tool_input } = JSON.parse(readFileSync(0, "utf8"));

// Codex can change multiple files in one patch. Only headers name destinations.
const paths =
  tool_name === "apply_patch"
    ? Array.from(
        tool_input.command.matchAll(/^\*\*\* (?:Add File|Update File|Move to): (.+)$/gm),
        (match) => match[1],
      )
    : [tool_input.file_path];

const files = new Set();
for (const path of paths) {
  if (!/\.tsx?$/.test(path)) continue;
  const file = resolve(cwd, path);
  // A moved file's original path no longer exists. Never format outside this checkout.
  if (existsSync(file) && realpathSync(file).startsWith(root + sep)) files.add(file);
}

if (files.size > 0) {
  for (const args of [["oxfmt"], ["oxlint", "-c", "oxlint.json"]]) {
    const result = spawnSync("pnpm", ["exec", ...args, ...files], {
      cwd: root,
      encoding: "utf8",
    });
    if (result.status !== 0) {
      process.stderr.write(result.error ? result.error.message : result.stdout + result.stderr);
      process.exit(2);
    }
  }
}
