import { createInterface } from "readline";

export function cleanInput(input: string): string[] {
  return input
    .trim()
    .split(/\s+/)
    .filter((substring: String) => substring !== "")
    .map((word: string) => word.toLowerCase());
}

export function startREPL() {
  const input = process.stdin;
  const output = process.stdout;
  const userInterface = createInterface({ input, output });
  userInterface.setPrompt("> ");

  userInterface.prompt();

  userInterface.on("line", (input) => {
    const parsedInput = cleanInput(input);
    if (parsedInput.length > 0) {
      console.log(`Your command was: ${parsedInput[0]}`);
    }
    userInterface.prompt();
  });
}
