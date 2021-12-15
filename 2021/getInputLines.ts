import fs from "fs";
import path from "path";

export const getInputLines = (day: string): string[] => {
  const file = path.join(__dirname, `./day_${day}/input.txt`);
  const input = fs.readFileSync(file, "utf8");
  if (input.startsWith("\0GITCRYPT\0")) {
    throw new Error(`${file} is git-crypt encrypted; run \`git-crypt unlock\``);
  }

  return input.split("\n").filter((line) => line !== "");
};

export const time = <T>(name: string, fn: () => T): T => {
  console.time(name);
  const result = fn();
  console.timeEnd(name);
  return result;
};
