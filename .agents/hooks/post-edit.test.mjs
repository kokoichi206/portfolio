import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, beforeEach, expect, it } from "vitest";

const root = process.cwd();
let cwd;

beforeEach(() => {
  cwd = mkdtempSync(join(root, "hook test "));
});

afterEach(() => rmSync(cwd, { recursive: true }));

const postEdit = (configPath, tool_name, tool_input) => {
  const config = JSON.parse(readFileSync(configPath, "utf8"));
  const rule = config.hooks.PostToolUse.find(({ matcher }) => new RegExp(matcher).test(tool_name));
  return spawnSync(rule.hooks[0].command, {
    shell: true,
    cwd,
    env: { ...process.env, CLAUDE_PROJECT_DIR: root },
    input: JSON.stringify({ cwd, tool_name, tool_input }),
    encoding: "utf8",
  });
};

it("formats only the files added, updated or moved by a Codex patch", () => {
  for (const name of ["new.ts", "updated.ts", "new card.tsx", "other.ts"]) {
    writeFileSync(join(cwd, name), "export const n=1");
  }
  const result = postEdit(".codex/hooks.json", "apply_patch", {
    command: `*** Begin Patch
*** Add File: new.ts
+export const n=1
*** Update File: updated.ts
@@
-export const n=0
+export const n=1
*** Update File: old.tsx
*** Move to: new card.tsx
@@
-export const n=0
+export const n=1
*** Delete File: removed.ts
*** End Patch`,
  });
  expect(result.status, result.stderr).toBe(0);
  for (const name of ["new.ts", "updated.ts", "new card.tsx"]) {
    expect(readFileSync(join(cwd, name), "utf8")).toBe("export const n = 1;\n");
  }
  expect(readFileSync(join(cwd, "other.ts"), "utf8")).toBe("export const n=1");
});

it("reports lint errors to Claude Code after formatting", () => {
  const file_path = join(cwd, "invalid.ts");
  writeFileSync(file_path, "console.log(1)");
  const result = postEdit(".claude/settings.json", "Edit", { file_path });
  expect(result.status).toBe(2);
  expect(result.stderr).toContain("no-console");
  expect(readFileSync(file_path, "utf8")).toBe("console.log(1);\n");
});

it("reports formatting failures on Claude Code writes", () => {
  const file_path = join(cwd, "broken.ts");
  writeFileSync(file_path, "const = ;");
  const result = postEdit(".claude/settings.json", "Write", { file_path });
  expect(result.status).toBe(2);
  expect(result.stderr).toContain("broken.ts");
});
