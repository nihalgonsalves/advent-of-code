type Cell = {
	rowIndex: number;
	colIndex: number;
};

const getSquares = (input: string[], allowSkew: boolean): number => {
	const matrix = input.map((line) => [...line].map((char) => char === "#"));

	const trees = matrix.flatMap((row, rowIndex) =>
		row.flatMap((isTree, colIndex) => (isTree ? [{ rowIndex, colIndex }] : [])),
	);

	let count = 0;

	for (const tree of trees) {
		for (const otherTree of trees) {
			if (!(tree.rowIndex < otherTree.rowIndex && tree.colIndex <= otherTree.colIndex)) {
				continue;
			}

			const dCol = tree.colIndex - otherTree.colIndex;
			const dRow = tree.rowIndex - otherTree.rowIndex;
			const skew = dRow - dCol;

			if ((!allowSkew && skew !== 0) || skew % 2 !== 0) {
				continue;
			}

			const cornerA: Cell = {
				rowIndex: tree.rowIndex - skew / 2,
				colIndex: otherTree.colIndex - skew / 2,
			};
			const cornerB: Cell = {
				rowIndex: otherTree.rowIndex + skew / 2,
				colIndex: tree.colIndex + skew / 2,
			};

			if (
				matrix[cornerA.rowIndex]?.[cornerA.colIndex] &&
				matrix[cornerB.rowIndex]?.[cornerB.colIndex]
			) {
				count++;
			}
		}
	}

	return count;
};

export const run1 = (input: string[]): number => {
	return getSquares(input, false);
};

export const run2 = (input: string[]): number => {
	return getSquares(input, true);
};
