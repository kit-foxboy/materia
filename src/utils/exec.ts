export function runCommand(command: string): string | number | undefined {
    const fullCommand = command.split(" ");

    try {
        const proc = Bun.spawnSync(fullCommand, { stdout: "pipe", stderr: "pipe" });

        if (proc.exitCode === 0) {
            return proc.stdout.toString().trim();
        }
        else {
            throw new Error(`Command failed with exit code ${proc.exitCode}`);
        }
    }
    catch (error) {
        console.error("Error executing command:", error);
    }
}
