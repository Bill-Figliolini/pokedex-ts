import { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input
    .trim()
    .split(/\s+/)
    .filter((substring: String) => substring !== "")
    .map((word: string) => word.toLowerCase());
}

export function startREPL(state: State) {
  state.cli.prompt();

  state.cli
    .on("line", async (input) => {
      const parsedInput = cleanInput(input);
      if (parsedInput.length > 0) {
        const command = state.commands[parsedInput[0]];

        if (command === undefined) {
          console.log("Unknown command");
        } else {
          try {
            await command.callback(state, ...parsedInput.slice(1));
          } catch (err) {
            console.log("Error: " + err);
          }
        }
      }
      state.cli.prompt();
    })
    .on("close", () => process.exit(0));
}
