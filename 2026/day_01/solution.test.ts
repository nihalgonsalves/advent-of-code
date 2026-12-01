import { describe, expect, it } from "vitest";

import { getInputLines } from "../../getInputLines";

import { run1, run2 } from "./solution";

const input = await getInputLines(import.meta.url);

// first code block from the puzzle — double-check it's the right one
const sample: string[] = [
	"57",
	"57",
	"55",
	"57",
	"76",
	"78",
	"57",
	"45",
	"43",
	"78",
	"43",
	"76",
	"43",
	"78",
	"57",
	"45",
	"57",
	"76",
	"43",
	"43",
	"76",
];

describe("day 01", () => {
	describe("part 1", () => {
		it("should return the correct sample value", () => {
			expect(run1(sample)).toBe(186276);
		});

		it("should return the correct value", () => {
			expect(run1(input)).toBe(66505852);
		});
	});

	describe("part 2", () => {
		it("should return the correct sample value", () => {
			expect(run2(sample)).toBe(193050);
		});

		it("should return the correct value", () => {
			expect(run2(input)).toBe(192262290);
		});
	});
});
