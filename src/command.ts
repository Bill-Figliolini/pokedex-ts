import { Pokeapi, ShallowLocations } from "./pokeapi.js";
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
      description: "Displays the next 20 locations",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "Displays the previous 20 locations",
      callback: commandMapb,
    },
  };
}

async function commandExit(state: State) {
  console.log("Closing the Pokedex... Goodbye!");
  state.cli.close();
}

async function commandHelp(state: State) {
  console.log("Welcome to the Pokedex!");
  console.log("Usage:");
  console.log("");
  for (const command of Object.values(state.commands)) {
    console.log(`${command.name}: ${command.description}`);
  }
}

async function commandMap(state: State) {
  let nextPage = state.LocationsPage;
  const locations = await state.api.fetchLocations(nextPage, 20);
  for (const location of locations.results) {
    console.log(location.name);
  }
  state.LocationsPage++;
}

async function commandMapb(state: State) {
  let prevPage = 0;
  if (state.LocationsPage > 0) {
    prevPage = state.LocationsPage - 1;
    state.LocationsPage--;
  }
  const locations = await state.api.fetchLocations(prevPage, 20);
  for (const location of locations.results) {
    console.log(location.name);
  }
}
