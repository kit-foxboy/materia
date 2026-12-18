#! /usr/bin/env bun
import { Command } from "@commander-js/extra-typings";

import { meta } from "../utils/meta";
import { helpCommand } from "./commands/help";
import { versionCommand } from "./commands/version";

const program = new Command();
program.name("materia").description("Materia CLI");
program.version(meta.version, "-v, --version", "Display the version information");
program.addCommand(helpCommand, { isDefault: true });
program.addCommand(versionCommand);

program.parse(Bun.argv);
