import { CLICommand, State } from "./state.js";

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
    map: {
      name: "map",
      description: "Prints all known Locations on the map",
      callback: commandMap,
    },
  };
}

function commandExit(state: State) {
  console.log("Closing the Pokedex... Goodbye!");
  state.cli.close();
}

function commandHelp(state: State) {
  console.log("Welcome to the Pokedex!");
  console.log("Usage:");
  console.log("");
  for (const command of Object.values(state.commands)) {
    console.log(`${command.name}: ${command.description}`);
  }
}

function commandMap(state: State) {}
