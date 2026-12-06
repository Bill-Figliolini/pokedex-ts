import { createInterface } from "readline";
import { CLICommand } from "./command.js";

export function cleanInput(input: string): string[] {
  return input
    .trim()
    .split(/\s+/)
    .filter((substring: String) => substring !== "")
    .map((word: string) => word.toLowerCase());
}

export function startREPL() {
  const commands = getCommands();

  const input = process.stdin;
  const output = process.stdout;

  const userInterface = createInterface({ input, output });
  userInterface.setPrompt("> ");

  userInterface.prompt();

  userInterface.on("line", (input) => {
    const parsedInput = cleanInput(input);
    if (parsedInput.length > 0) {
      const command = commands[parsedInput[0]];

      if (command === undefined) {
        console.log("Unknown command");
      } else {
        command.callback(commands);
      }
    }
    userInterface.prompt();
  });
}

function commandExit() {
  console.log("Closing the Pokedex... Goodbye!");
  process.exit(0);
}

function commandHelp(commands: Record<string, CLICommand>) {
  console.log("Welcome to the Pokedex!");
  console.log("Usage:");
  console.log("");
  for (const command of Object.values(commands)) {
    console.log(`${command.name}: ${command.description}`);
  }
}

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Prints the Pokedex's commands",
      callback: commandHelp,
    },
  };
}
