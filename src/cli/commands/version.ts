import { Command } from "@commander-js/extra-typings";

import { meta } from "../../utils/meta";

export const versionCommand = new Command("version")
    .name("version")
    .description("Display the version information")
    .action(() => {
        console.log(meta.version);
    });
