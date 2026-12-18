import { Command } from "@commander-js/extra-typings";

const helpText = `
Usage: materia [options] [command]

Options:
  -h, --help     Display help information

Commands:
  help           Display help information
  compose        Compose your stack, defaults to current directory compose.yaml (not yet implemented)
  version        Display the version information
`;

export const helpCommand = new Command("help")
    .name("help")
    .description("Display help information")
    .action(() => {
        console.log(helpText);
    });
