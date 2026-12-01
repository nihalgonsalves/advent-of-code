import fs from "node:fs";

export const getInput = async (base: string) => {
	const url = new URL("./input.txt", base);
	const input = await fs.promises.readFile(url, "utf8");
	if (input.startsWith("\0GITCRYPT\0")) {
		throw new Error(
			`${url.pathname} is git-crypt encrypted; run \`git-crypt unlock\` (see README.md)`,
		);
	}
	return input;
};

export const toLines = (text: string): string[] => text.split("\n").filter((line) => line !== "");

export const getInputLines = async (base: string): Promise<string[]> =>
	toLines(await getInput(base));
