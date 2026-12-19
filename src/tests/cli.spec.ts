import { afterEach, describe, expect, test } from "bun:test";
import { chmodSync, existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const cli = fileURLToPath(new URL("../cli/index.ts", import.meta.url));
const temporaryPaths: string[] = [];

function runCli(args: string[], path = Bun.env.PATH) {
    const result = Bun.spawnSync([process.execPath, cli, ...args], {
        env: { ...Bun.env, PATH: path },
        stdout: "pipe",
        stderr: "pipe",
    });

    return {
        exitCode: result.exitCode,
        stdout: result.stdout.toString(),
        stderr: result.stderr.toString(),
    };
}

function dockerPath(docker?: string) {
    const path = mkdtempSync(join(tmpdir(), "materia-cli-test-"));
    temporaryPaths.push(path);

    if (docker !== undefined) {
        const executable = join(path, "docker");
        writeFileSync(executable, `#!/bin/sh\n${docker}\n`);
        chmodSync(executable, 0o755);
    }

    return path;
}

afterEach(() => {
    for (const path of temporaryPaths.splice(0)) {
        rmSync(path, { recursive: true, force: true });
    }
});

describe("CLI", () => {
    test.each(["version", "--version", "-v"])("%s prints the version", (arg) => {
        const result = runCli([arg]);
        expect(result.exitCode).toBe(0);
        expect(result.stdout.trim()).toBe("0.0.1");
        expect(result.stderr).toBe("");
    });

    test.each(["help", "--help", "-h"])("%s prints help", (arg) => {
        const result = runCli([arg]);
        expect(result.exitCode).toBe(0);
        expect(result.stdout).toContain("Usage: materia [options] [command]");
        expect(result.stdout).toContain("Commands:");
        expect(result.stdout).toContain("compose");
        expect(result.stdout).toContain("version");
        expect(result.stderr).toBe("");
    });

    test("an invalid command prints help", () => {
        const result = runCli(["not-a-command"]);
        const output = result.stdout + result.stderr;
        expect(output).toContain("Usage: materia");
        expect(output).toContain("Commands:");
    });

    test("compose succeeds when Docker Compose is installed", () => {
        const path = dockerPath(`: > "$0.called"\necho "Docker Compose version v2.0.0"\nexit 0`);
        const result = runCli(["compose"], path);
        expect(existsSync(join(path, "docker.called"))).toBe(true);
        expect(result.exitCode).toBe(0);
        expect(result.stderr).toBe("");
        expect(result.stdout).not.toMatch(/error/i);
    });

    test("compose reports an error when Docker Compose is missing", () => {
        const path = dockerPath(`case "$1" in\n  compose) exit 1 ;;\n  *) echo "Docker version 27.0.0"; exit 0 ;;\nesac`);
        const result = runCli(["compose"], path);
        expect(result.stdout + result.stderr).toMatch(/error/i);
    });

    test("compose reports an error when Docker is missing", () => {
        const result = runCli(["compose"], dockerPath());
        expect(result.stdout + result.stderr).toMatch(/error/i);
        expect(result.stdout + result.stderr).toMatch(/docker/i);
    });
});
