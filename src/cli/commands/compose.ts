import { Command } from "@commander-js/extra-typings";

import { runCommand } from "../../utils/exec";

export const composeCommand = new Command("compose")
    .description("Manage Docker Compose services")
    .option("-f, --file <path>", "Specify the Compose file")
    .action(() => {
        checkDockerAvailability();
        console.log("Docker is available");
        // TODO: Implement the compose command functionality
    });

function checkDockerAvailability() {
    // TODO: Offer to install Docker Compose if it's not available, preferring rootless if possible but that's a can of worms for later
    try {
        const result = runCommand("docker compose --version");
        if (typeof result === "number" && result !== 0) {
            console.error("Docker exists but Compose plugin is missing");
        }
    }
    catch {
        console.error("Docker is not available. Please install Docker to use this command.");
    }
}
