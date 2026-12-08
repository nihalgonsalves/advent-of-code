type Instruction =
	| { point: string; type: "position"; x: number; y: number }
	| { point: string; type: "distance"; dx: number; dy: number; anchor: string }
	| { point: string; type: "between"; a: string; b: string };

type Shovel = Instruction & { type: "between" };

const parseInput = (input: string[]) => {
	let shovel: Shovel | undefined;

	const instructions = new Map<string, Instruction>(
		input.map((line) => {
			const isAtGroups = /^(?<point>[A-Z]+) is at (?<x>\d+),(?<y>\d+)$/.exec(line)?.groups;
			if (isAtGroups) {
				return [
					isAtGroups.point,
					{
						type: "position",
						point: isAtGroups.point,
						x: parseInt(isAtGroups.x),
						y: parseInt(isAtGroups.y),
					},
				];
			}

			const fromGroups =
				/^(?<point>[A-Z]+) is (?<dx>(\+|-)\d+),(?<dy>(\+|-)\d+) from (?<anchor>[A-Z]+)$/.exec(
					line,
				)?.groups;
			if (fromGroups) {
				return [
					fromGroups.point,
					{
						type: "distance",
						point: fromGroups.point,
						dx: parseInt(fromGroups.dx),
						dy: parseInt(fromGroups.dy),
						anchor: fromGroups.anchor,
					},
				];
			}

			const betweenGroups = /^(?<point>[A-Z]+) is between (?<a>[A-Z]+) and (?<b>[A-Z]+)$/.exec(
				line,
			)?.groups;
			if (betweenGroups) {
				const instr = {
					type: "between",
					point: betweenGroups.point,
					a: betweenGroups.a,
					b: betweenGroups.b,
				} satisfies Instruction;

				if (betweenGroups.point === "SHOVEL") {
					shovel = instr;
				}

				return [betweenGroups.point, instr];
			}

			throw new Error(`ParseError: ${line}`);
		}),
	);

	if (!shovel) {
		throw new Error("Shovel not found");
	}

	return { shovel, instructions };
};

const getPositions = (shovel: Shovel, instructions: Map<string, Instruction>) => {
	const points = new Set<string>();
	const cursors: (Instruction | undefined)[] = [shovel];
	const positions = new Map<string, { x: number; y: number }>();

	// Collect relevant points only (i.e. reachable via starting from the SHOVEL instruction)
	while (cursors.length) {
		let cursor = cursors.pop();
		switch (cursor?.type) {
			case "between":
				if (!points.has(cursor.a)) {
					cursors.push(instructions.get(cursor.a));
				}
				if (!points.has(cursor.b)) {
					cursors.push(instructions.get(cursor.b));
				}
				points.add(cursor.a);
				points.add(cursor.b);
				break;

			case "distance":
				if (!points.has(cursor.anchor)) {
					cursors.push(instructions.get(cursor.anchor));
				}
				points.add(cursor.anchor);
				break;

			case "position":
				positions.set(cursor.point, { x: cursor.x, y: cursor.y });
				break;

			case undefined:
			default:
				break;
		}
	}

	// Iterate until all unknown points are figured out
	while (points.size) {
		for (const point of points) {
			const instr = instructions.get(point);

			switch (instr?.type) {
				case "between": {
					const a = positions.get(instr.a);
					const b = positions.get(instr.b);
					if (a != null && b != null) {
						positions.set(point, {
							x: (a.x + b.x) / 2,
							y: (a.y + b.y) / 2,
						});
						points.delete(point);
					}
					break;
				}

				case "distance": {
					const anchor = positions.get(instr.anchor);
					if (anchor != null) {
						positions.set(point, {
							x: anchor.x + instr.dx,
							y: anchor.y + instr.dy,
						});
						points.delete(point);
					}
					break;
				}

				case "position":
					points.delete(point);
					break;

				case undefined:
				default:
					break;
			}
		}
	}

	return positions;
};

export const run1 = (input: string[]): `${number},${number}` => {
	const { shovel, instructions } = parseInput(input);
	const positions = getPositions(shovel, instructions);

	const x = (positions.get(shovel.a)!.x + positions.get(shovel.b)!.x) / 2;
	const y = (positions.get(shovel.a)!.y + positions.get(shovel.b)!.y) / 2;

	return `${x},${y}`;
};

export const run2 = (_input: string[]): number => {
	return 0;
};
