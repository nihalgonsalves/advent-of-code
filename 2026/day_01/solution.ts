const getCounts = (input: string[]) =>
	Map.groupBy(input, (input) => input)
		.entries()
		.map(([value, items]) => {
			const count = items.length;
			return { value, count };
		})
		.toArray();

export const run1 = (input: string[]): number =>
	getCounts(input)
		.toSorted((a, b) => b.count - a.count)
		.slice(0, 3)
		.reduce<number>((acc, cur) => acc * parseInt(cur.value), 1);

export const run2 = (input: string[]): number =>
	getCounts(input)
		.toSorted((a, b) => a.count - b.count)
		.slice(0, 3)
		.reduce<number>((acc, cur) => acc * parseInt(cur.value), 1);
