import { describe, expect, it } from "vitest";

import { getInputLines } from "../../getInputLines";

import { run1, run2 } from "./solution";

const input = await getInputLines(import.meta.url);

const sample: string[] = [
	//
	"7-8",
	"6-9,8",
	"1-4,6",
	"5-7,6,2",
	"9-2,4",
	"3-1",
	"8-3",
];

describe("day 06", () => {
	describe("part 1", () => {
		it("should return the correct sample value", () => {
			expect(run1(sample)).toBe(6);
		});

		it("should return the correct value", () => {
			expect(run1(input)).toBe(1125);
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
