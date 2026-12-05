import { readFile } from "node:fs/promises";
import { argv, exit } from "node:process";

const waypoints = new Map([["r", 0], ["o", 1], ["y", 2], ["g", 3], ["b", 4], ["v", 5]]);

function waypointDist(color: string) {
    const waypointPos = waypoints.get(color) ?? 0;
    return waypointPos > 0 ? waypointPos : 6;
}

function part1(contents: string) {
    let currentPos = waypoints.get(contents.slice(0,1)) ?? 0;
    let totalDistance = currentPos > 0 ? currentPos : 6;
    for (const nextColor of contents.slice(1, -1)) {
        //console.log(nextColor);
        let nextMove = (waypoints.get(nextColor) ?? 0) - currentPos;
        //console.log(nextMove);
        
        if (nextMove <= 0) {
            nextMove += 6;
        }

        totalDistance += nextMove;
        currentPos = (waypoints.get(nextColor) ?? 0);

        //console.log(nextMove);
    }

    console.log(contents, " total distance: ", totalDistance);
}

function robotDistance(program: string) {
    let currentPos = waypoints.get(program.slice(0,1)) ?? 0;
    let totalDistance = currentPos > 0 ? currentPos : 6;
    for (const nextColor of program.slice(1)) {
        let nextMove = (waypoints.get(nextColor) ?? 0) - currentPos;
        
        if (nextMove <= 0) {
            nextMove += 6;
        }

        totalDistance += nextMove;
        currentPos = (waypoints.get(nextColor) ?? 0);
    }

    return totalDistance;
}

function part2(contents: string) {
    let programSymbols = new Map();
    for (const nextSymbol of contents.slice(0, -1)) {
        programSymbols.set(nextSymbol, (programSymbols.get(nextSymbol) ?? 0) + 1);
    }

    let totalDistance = 0;
    let prevCharIndex = -1;

    for (const ch of "rvbgyo") {
        if ((programSymbols.get(ch) ?? 0) !== 0) {
            const currCharIndex = "roygbv".indexOf(ch);
            let firstCharScore = prevCharIndex === -1 ? waypointDist(ch) : currCharIndex - prevCharIndex;
            if (firstCharScore < 0) {
                firstCharScore += 6;
            }
            totalDistance += firstCharScore + (6 * (programSymbols.get(ch) - 1));
            prevCharIndex = currCharIndex;
        }
    }

    console.log(totalDistance);
}

async function main(): Promise<void> {
  const filePath = argv[2];

  if (!filePath) {
    console.error("Usage: tsx src/day1/day1.ts <file-path>");
    exit(1);
  }

  try {
    const contents = await readFile(filePath, { encoding: "utf-8" });
    part1(contents);
    part2(contents);
    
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