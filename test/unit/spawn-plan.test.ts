import { describe, expect, it } from "vitest";
import { spawnPlan } from "../../src/extension/desktop/aiProviders";

describe("spawnPlan", () => {
  it("builds the claude argv with every tool disabled, prompt on stdin and optional model", () => {
    expect(spawnPlan("claude-cli", {})).toEqual({
      binary: "claude",
      args: ["-p", "--output-format", "text", "--tools="],
      env: {},
    });
    expect(spawnPlan("claude-cli", { model: "claude-opus-5" }).args).toEqual([
      "-p",
      "--output-format",
      "text",
      "--tools=",
      "--model",
      "claude-opus-5",
    ]);
  });

  it("builds the codex argv with the strictest sandbox, stdin last and the last-message file", () => {
    const plan = spawnPlan("codex-cli", { model: "gpt-5" });
    expect(plan.binary).toBe("codex");
    expect(plan.args).toEqual([
      "exec",
      "--sandbox",
      "read-only",
      "--skip-git-repo-check",
      "--model",
      "gpt-5",
      "--output-last-message",
      "last-message.txt",
      "-",
    ]);
    expect(plan.args[plan.args.length - 1]).toBe("-");
  });

  it.runIf(process.platform === "win32")("passes only literal model IDs through Windows launchers", () => {
    for (const provider of ["claude-cli", "codex-cli"] as const) {
      for (const model of ["opus[1m]", "inference/team:model-v1.0"]) {
        expect(spawnPlan(provider, { model }).args).toContain(model);
      }
      for (const model of ["two words", "name&alias", "%model%", "--help", "name\n"]) {
        expect(() => spawnPlan(provider, { model })).toThrow("Use a model ID on Windows");
      }
    }
  });

  it("routes Layer 2 config dirs into the provider's own environment variable", () => {
    expect(spawnPlan("claude-cli", { configDir: "C:/logins/school" }).env).toEqual({
      CLAUDE_CONFIG_DIR: "C:/logins/school",
    });
    expect(spawnPlan("codex-cli", { configDir: "C:/logins/school" }).env).toEqual({
      CODEX_HOME: "C:/logins/school",
    });
    expect(spawnPlan("claude-cli", {}).env).toEqual({});
  });
});
