import { describe, expect, it } from "vitest";

import { getInputLines } from "../../getInputLines";

import { run1, run2 } from "./solution";

const input = await getInputLines(import.meta.url);

describe("day 02", () => {
	describe("part 1", () => {
		it.each([
			["obbvb", 16],
			["roygbv", 11],
			["vbgyor", 30],
			["vvvvvv", 35],
		] as const)("should return the correct sample value for %s", (input, output) => {
			expect(run1([input])).toBe(output);
		});

		it("should return the correct value", () => {
			expect(run1(input)).toBe(3341);
		});
	});

	describe("part 2", () => {
		it.each([
			["rybryb", 32], // rrbbyy
			["vrvbvg", 33], // rvvvbg
			["groovyyoyo", 55],
			["roygbvroygbvroygbv", 103],
		] as const)("should return the correct sample value for %s", (input, output) => {
			expect(run2([input])).toBe(output);
		});

		it("should return the correct value", () => {
			expect(run2(input)).toBe(5497);
		});
	});
});
