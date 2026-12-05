import { access } from "node:fs/promises";
import { dirname, join } from "node:path";

import { defineConfig, type Plugin } from "vitest/config";

const RELATED_FILES = ["input.txt"];

const exists = async (file: string) =>
	access(file).then(
		() => true,
		() => false,
	);

const relatedFiles = (): Plugin => ({
	name: "related-files",
	async transform(_code, id) {
		if (!id.endsWith(".test.ts")) return null;
		const files = RELATED_FILES.map((name) => join(dirname(id), name));
		for (const file of files) {
			if (await exists(file)) this.addWatchFile(file);
		}
		return null;
	},
});

export default defineConfig({
	plugins: [relatedFiles()],
});
