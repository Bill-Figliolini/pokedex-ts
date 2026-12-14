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
    explore: {
      name: "explore",
      description: "Explores the given location",
      callback: commandExplore,
    },
    catch: {
      name: "catch",
      description: "Attempts to catch the specified pokemon",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect",
      description: "Inspects a specified caught pokemon",
      callback: commandInspect,
    },
    pokedex: {
      name: "Pokedex",
      description: "Lists all caught pokemon",
      callback: commandPokedex,
    },
  };
}

async function commandExit(state: State) {
  console.log("Closing the Pokedex... Goodbye!");
  state.api.closeCache();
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
  state.LocationsPage = Math.max(state.LocationsPage - 1, 0);
  const prevPage = Math.max(state.LocationsPage - 1, 0);
  const locations = await state.api.fetchLocations(prevPage, 20);
  for (const location of locations.results) {
    console.log(location.name);
  }
}

async function commandExplore(state: State, location?: string) {
  if (location === undefined) {
    console.log("Please enter a Location name");
    return;
  }
  const location_details = await state.api.fetchLocation(location);
  if (location_details !== undefined) {
    console.log(`Exploring ${location}...`);
    if (location_details.pokemon.length != 0) {
      console.log("Found Pokemon:");
      for (const pokemon of location_details.pokemon) {
        console.log(`- ${pokemon}`);
      }
    } else {
      console.log("No Pokemon Found");
    }
  } else {
    console.log("Location not found");
  }
}

async function commandCatch(state: State, pokemon?: string) {
  if (pokemon === undefined) {
    console.log("Please enter a Pokemon name");
    return;
  }

  const pokemonDetails = await state.api.fetchPokemon(pokemon);
  if (pokemonDetails !== undefined) {
    console.log(`Throwing a Pokeball at ${pokemon}...`);
    const catchAttempt = Math.random() * 400;

    if (catchAttempt > pokemonDetails.catchRate) {
      console.log(`${pokemon} was caught!`);
      state.pokedex[pokemon] = pokemonDetails;
    } else {
      console.log(`${pokemon} got away...`);
    }
  } else {
    console.log("Pokemon not found");
  }
}

async function commandInspect(state: State, pokemon: string) {
  const details = state.pokedex[pokemon];

  if (details === undefined) {
    console.log("You have not caught that pokemon");
  } else {
    for (const [field, value] of Object.entries(details)) {
      console.log(`${field}: ${value}`);
    }
  }
}

async function commandPokedex(state: State) {
  console.log("Your Pokedex:");
  for (const pokemon in state.pokedex) {
    console.log(pokemon);
  }
}
