import { Graph, alg } from "@dagrejs/graphlib";

const parseInput = (input: string[]) => {
	const instructions = input.values().map((line) => {
		const [light, otherLightsStr] = line.split("-");
		const otherLights = otherLightsStr.split(",");

		return { light, otherLights };
	});

	const graph = new Graph({ directed: false });

	for (const { light, otherLights } of instructions) {
		for (const otherLight of otherLights) {
			graph.setEdge(light, otherLight);
		}
	}

	return graph;
};

const findCorners = (graph: Graph) =>
	new Set(
		graph.nodes().filter((node) => {
			const neighbors = graph.neighbors(node);
			if (neighbors?.length !== 2) {
				return false;
			}

			return neighbors.every((n) => graph.neighbors(n)?.length === 3);
		}),
	);

export const run1 = (input: string[]): number => {
	const graph = parseInput(input);
	const corners = findCorners(graph);
	const weights = new Map(corners.values().map((c) => [c, alg.dijkstra(graph, c)] as const));

	for (const node of graph.nodes()) {
		if (corners.has(node)) {
			continue;
		}

		const distances = new Set(corners.values().map((c) => weights.get(c)![node].distance));
		if (distances.size === 1) {
			return parseInt(node);
		}
	}

	throw new Error("Not found");
};

export const run2 = (_input: string[]): number => {
	return 0;
};
