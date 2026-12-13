import { createInterface, type Interface } from "readline";
import { getCommands } from "./command.js";
import { Pokeapi, PokemonDetails } from "./pokeapi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  commands: Record<string, CLICommand>;
  cli: Interface;

  api: Pokeapi;
  LocationsPage: number;
  pokedex: Record<string, PokemonDetails>;
};

export function initState(): State {
  const cli = initCLI();
  const commands = getCommands();
  const api = new Pokeapi();
  const LocationsPage = 0;
  return {
    commands,
    cli,
    api,
    LocationsPage,
    pokedex: {},
  };
}

function initCLI(): Interface {
  const input = process.stdin;
  const output = process.stdout;
  const prompt = "> ";

  const cli = createInterface({ input, output, prompt });

  return cli;
}
