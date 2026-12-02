const pattern = "roygbv";

const patternIterator = function* (initialPatternIndex = 0, direction: 1 | -1 = 1) {
	let patternIndex = initialPatternIndex;

	while (true) {
		if (direction === 1 && patternIndex === pattern.length) {
			patternIndex = 0;
		} else if (direction === -1 && patternIndex === -1) {
			patternIndex = pattern.length - 1;
		}

		const value = pattern[patternIndex];
		patternIndex += direction;

		yield value;
	}
};

/* for ... of directly calls return() and closes the iterator */
const withoutReturn = <T, TReturn, TNext>(
	iterator: Generator<T, TReturn, TNext>,
): Iterable<T, TReturn, TNext> => ({
	[Symbol.iterator]: () => ({ next: (...args: [] | [TNext]) => iterator.next(...args) }),
});

export const run1 = ([input]: string[]): number => {
	const iterator = patternIterator();
	// the initial position does not count
	iterator.next();

	let distance = 0;
	for (const char of input) {
		for (const value of withoutReturn(iterator)) {
			distance += 1;
			if (value === char) {
				break;
			}
		}
	}

	return distance;
};

const furthestNextCharacter = (currentCharacter: string, chars: Set<string>) => {
	// roygbv
	// for r -> furthest is the _next_ r itself, then v, b, g, y, o, r
	// generalisable by starting at the character and iterating backwards
	const next = patternIterator(pattern.indexOf(currentCharacter), -1)
		.take(pattern.length)
		.find((char) => chars.has(char));

	if (!next) {
		throw new Error("Invariant: not found");
	}

	return next;
};

export const run2 = ([input]: string[]): number => {
	const chars = [...input];
	const bestConfiguration: string[] = [];

	while (chars.length) {
		const next = furthestNextCharacter(bestConfiguration.at(-1) ?? pattern[0], new Set(chars));

		chars.splice(
			chars.findIndex((v) => v === next),
			1,
		);
		bestConfiguration.push(next);
	}

	return run1([bestConfiguration.join("")]);
};
