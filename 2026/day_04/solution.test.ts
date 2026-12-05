import { describe, expect, it } from "vitest";

import { getInputLines } from "../../getInputLines";

import { run1, run2 } from "./solution";

const input = await getInputLines(import.meta.url);

describe("day 04", () => {
	describe("part 1", () => {
		const sample: string[] = [
			//
			"rgbrgbrgbr",
			"?rv",
			"o??v???y",
			"??bg?v??",
			"??b?????",
			"???",
		];

		it("should return the correct sample value", () => {
			expect(run1(sample)).toBe(16);
		});

		it("should return the correct value", () => {
			expect(run1(input)).toBe(8073);
		});
	});

	describe("part 2", () => {
		const sample = [
			"rro??",
			"?g",
			"?g???",
			"??r?????",
			"??g?",
			"??",
			"yy?v?o",
			"???v",
			"b?g??",
			"?y??v?or",
			"????r?o",
			"??",
			"?????",
			"?r??v?r",
		];

		it("should return the correct sample value", () => {
			expect(run2(sample)).toBe(16);
		});

		it("should return the correct value", () => {
			expect(run2(input)).toBe(1861);
		});
	});
});
