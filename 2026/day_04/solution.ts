import { chunk, range, sum } from "es-toolkit";

const colors = ["r", "o", "y", "g", "b", "v"] as const;

const patternIterator = function* (patternTemplate: string) {
	for (const color of colors) {
		yield patternTemplate.replace("?", color);
	}
};

const findPattern = (line: string) => {
	const chars = [...line];

	for (const i of range(1, chars.length + 1)) {
		const chunks = chunk(chars, i).map((c) => c.join(""));
		const matches = (p: string) =>
			chunks.every(
				(chunk) =>
					chunk.length <= p.length &&
					[...chunk].every((c, i) => chunk[i] === "?" || p[i] === "?" || p[i] === c),
			);

		const pattern = chunks[0];

		const recursivelyFindNextSlot = (patternTemplate: string): string | null => {
			if (!patternTemplate.includes("?")) {
				return matches(patternTemplate) ? patternTemplate : null;
			}

			for (const patternWithNextColor of patternIterator(patternTemplate)) {
				if (matches(patternWithNextColor)) {
					return recursivelyFindNextSlot(patternWithNextColor);
				}
			}

			return null;
		};

		const next = recursivelyFindNextSlot(pattern);
		if (next) {
			return next;
		}
	}

	throw new Error("No pattern found");
};

export const run1 = (input: string[]): number => sum(input.map((line) => findPattern(line).length));

export const run2 = (input: string[]): number => {
	return run1([input.join("")]);
};
