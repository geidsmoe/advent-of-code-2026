import { readFile } from "node:fs/promises";
import { argv, exit } from "node:process";

async function main(): Promise<void> {
  const filePath = argv[2];

  if (!filePath) {
    console.error("Usage: tsx src/day1/day1.ts <file-path>");
    exit(1);
  }

  try {
    const contents = await readFile(filePath, { encoding: "utf-8" });
    const lines = contents.split(/\r?\n/);

    console.log(`Read ${contents.length} characters, ${lines.length} lines from ${filePath}`);

    const m = new Map<string, number>();
    for (const line of lines) if (line !== '') m.set(line, (m.get(line) ?? 0) + 1);
    const sortedPairs = [...m].sort((a, b) => b[1] - a[1]);
    // part 1
    console.log(sortedPairs.slice(0, 3));
    console.log(sortedPairs.slice(0, 3).reduce(
      (accumulator, currentValue) => accumulator * parseInt(currentValue[0]), 1)
    )

    // part 2
    console.log(sortedPairs.slice(-3))
    console.log(sortedPairs.slice(-3).reduce(
      (accumulator, currentValue) => accumulator * parseInt(currentValue[0]), 1)
    )
    
    
  } catch (err) {
    const error = err as NodeJS.ErrnoException;
    if (error.code === "ENOENT") {
      console.error(`File not found: ${filePath}`);
    } else {
      console.error(`Failed to read file: ${error.message}`);
    }
    exit(1);
  }
}

main();