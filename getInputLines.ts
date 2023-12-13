import fs from "fs";

export const getInput = async (base: string) => {
  const url = new URL(`./input.txt`, base);
  const input = await fs.promises.readFile(url, "utf8");
  if (input.startsWith("\0GITCRYPT\0")) {
    throw new Error(
      `${url.pathname} is git-crypt encrypted; run \`git-crypt unlock\` (see README.md)`,
    );
  }
  return input;
};

export const getInputLines = async (base: string): Promise<string[]> => {
  return (await getInput(base)).split("\n").filter((line) => line !== "");
};

export const time = <T>(name: string, fn: () => T): T => {
  console.time(name);
  const result = fn();
  console.timeEnd(name);
  return result;
};
