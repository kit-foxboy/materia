#! /usr/bin/env bun
import { Command } from "@commander-js/extra-typings";

import { meta } from "../utils/meta";
import { composeCommand } from "./commands/compose";
import { helpCommand } from "./commands/help";
import { versionCommand } from "./commands/version";

const program = new Command();
program.name("materia").description("Materia CLI");
program.version(meta.version, "-v, --version", "Display the version information");
program.addCommand(helpCommand);
program.addCommand(versionCommand);
program.addCommand(composeCommand);
program.showHelpAfterError();

program.parse(Bun.argv);
