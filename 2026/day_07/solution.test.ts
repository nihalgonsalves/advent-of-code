import { describe, expect, it } from "vitest";

import { getInputLines } from "../../getInputLines";

import { run1, run2 } from "./solution";

const input = await getInputLines(import.meta.url);

const sample: string[] = [
	"A is at 10606,13707",
	"B is +17,-161 from A",
	"C is -91,+60 from D",
	"E is at 10379,13888",
	"G is +0,-0 from H",
	"SHOVEL is between F and C",
	"F is at 9960,13817",
	"D is between E and B",
];

describe("day 07", () => {
	describe("part 1", () => {
		it("should return the correct sample value", () => {
			expect(run1(sample)).toBe("10185,13797");
		});

		it("should return the correct value", () => {
			expect(run1(input)).toBe("11331,11094");
		});
	});

	describe("part 2", () => {
		it.todo("should return the correct sample value", () => {
			expect(run2(sample)).toBe(0);
		});

		it.todo("should return the correct value", () => {
			expect(run2(input)).toBe(0);
		});
	});
});
