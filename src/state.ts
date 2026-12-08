import { createInterface, type Interface } from "readline";
import { getCommands } from "./command.js";
import { getApi, Pokeapi } from "./pokeapi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State) => void;
};

export type State = {
  commands: Record<string, CLICommand>;
  cli: Interface;
  api: Pokeapi;
};

export function initState(): State {
  const cli = initCLI();
  const commands = getCommands();
  const api = getApi();
  return {
    commands,
    cli,
    api,
  };
}

function initCLI(): Interface {
  const input = process.stdin;
  const output = process.stdout;
  const prompt = "> ";

  const cli = createInterface({ input, output, prompt });

  return cli;
}
