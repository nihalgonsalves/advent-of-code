import { sum } from "es-toolkit";

type ButtonFn = (input: number) => number;

const parseButtons = (line: string) =>
	line.split(" ").map((button): ButtonFn => {
		const oneArityGroups = button.match(/^\[(?<operator>[*/]+)?(?<number>\d+)\]$/)?.groups;
		if (oneArityGroups) {
			const value = parseInt(oneArityGroups.number);
			switch (oneArityGroups.operator) {
				case "*":
					return (i) => i * value;
				case "/":
					return (i) => Math.floor(i / value);
				case undefined:
					return (i) => i * 10 + value;
				default:
					throw new Error(`ParseError: Unknown Operator ${oneArityGroups.operator}`);
			}
		}

		const twoArityGroups = button.match(/^\[(?<search>\d+)->(?<replace>\d+)\]$/)?.groups;
		if (twoArityGroups) {
			return (i) =>
				parseInt(i.toFixed(0).replaceAll(twoArityGroups.search, twoArityGroups.replace));
		}

		if (button === "[oct]") {
			return (i) => parseInt(i.toString(8));
		}

		if (button === "[bksp]") {
			return (i) => parseInt(i.toFixed(0).slice(0, -1) || "0");
		}

		throw new Error(`ParseError: ${button}`);
	});

export const run1 = ([input]: string[]): number => {
	const buttons = parseButtons(input);

	const values = new Set<number>();
	for (const buttonA of buttons) {
		values.add([buttonA].reduce((acc, button) => button(acc), 0));
		for (const buttonB of buttons) {
			values.add([buttonA, buttonB].reduce((acc, button) => button(acc), 0));
			for (const buttonC of buttons) {
				values.add([buttonA, buttonB, buttonC].reduce((acc, button) => button(acc), 0));
			}
		}
	}

	return sum([...values]);
};

export const run2 = ([input]: string[]): number => {
	const buttons = parseButtons(input);

	const seen = new Set<number>();
	const tryButtons = (input = 0) => {
		seen.add(input);

		for (const button of buttons) {
			const next = button(input);
			if (next >= 10_000 || seen.has(next)) {
				continue;
			}

			tryButtons(next);
		}
	};

	tryButtons();

	return sum([...seen]);
};
