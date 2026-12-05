import { describe, expect, it } from "vitest";

import { getInputLines } from "../../getInputLines";

import { run1, run2 } from "./solution";

const input = await getInputLines(import.meta.url);

const sample: string[] = ["[9] [*9] [/2] [1->9] [oct] [bksp]"];

describe("day 05", () => {
	describe("part 1", () => {
		it("should return the correct sample value", () => {
			expect(run1(sample)).toBe(4268);
		});

		it("should return the correct value", () => {
			expect(run1(input)).toBe(18787);
		});
	});

	describe("part 2", () => {
		it("should return the correct sample value", () => {
			expect(run2(sample)).toBe(35332647);
		});

		it("should return the correct value", () => {
			expect(run2(input)).toBe(41068008);
		});
	});
});
