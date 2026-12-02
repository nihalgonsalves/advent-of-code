#!/usr/bin/env node
/**
 * Minimal Advent of Code helper (replaces aoc-cli).
 *
 *   mise run aoc new [day] [--year 2026]       scaffold + download puzzle & input
 *   mise run aoc download [day] [--year 2026]  re-download puzzle (e.g. to get part 2)
 *   mise run aoc submit <1|2> <answer> [--day N] [--year 2026]
 *
 * Day/year default to today's puzzle (Eastern time) during December.
 * Session cookie: $ADVENT_OF_CODE_SESSION, injected by fnox (see README.md)
 */
import fs from "node:fs/promises";
import { parseArgs, styleText } from "node:util";

import TurndownService from "turndown";

import { toLines } from "./getInputLines.ts";

const BASE_URL = "https://adventofcode.com";
const USER_AGENT = "nihalgonsalves/advent-of-code";

// args

const { positionals, values } = parseArgs({
	allowPositionals: true,
	options: {
		day: { type: "string", short: "d" },
		year: { type: "string", short: "y" },
	},
});

const [command, ...rest] = positionals;

function fail(message: string): never {
	console.error(styleText("red", message));
	process.exit(1);
}

/** AoC unlocks at midnight US Eastern time. */
const today = () => Temporal.Now.plainDateISO("America/New_York");

const resolveDate = (dayArg: string | undefined) => {
	const now = today();
	const year = Number(values.year ?? now.year);
	const rawDay = dayArg ?? values.day;
	const day = Number(rawDay ?? (now.month === 12 ? now.day : NaN));
	if (!Number.isInteger(day) || day < 1 || day > 25) {
		fail(`Invalid or missing day (${rawDay ?? "none"}); pass one explicitly outside December`);
	}
	if (!Number.isInteger(year) || year < 2015) fail(`Invalid year: ${values.year}`);
	const dd = String(day).padStart(2, "0");
	const rel = `${year}/day_${dd}`;
	const url = `${BASE_URL}/${year}/day/${day}`;
	return { year, day, dd, rel, url, dir: new URL(`${rel}/`, import.meta.url) };
};

// http

const getSession = () =>
	process.env["ADVENT_OF_CODE_SESSION"]?.trim() ||
	fail("No $ADVENT_OF_CODE_SESSION: run via `mise run aoc` and see README.md for fnox setup");

const request = async (urlPath: string, init: RequestInit = {}) => {
	const res = await fetch(`${BASE_URL}${urlPath}`, {
		...init,
		headers: {
			...init.headers,
			cookie: `session=${getSession()}`,
			"user-agent": USER_AGENT,
		},
	});
	const body = await res.text();
	// logged-out pages still return 200 (with only part 1), so check explicitly
	if (/auth\/login"|Please log in/.test(body)) {
		fail("Session cookie missing or expired: grab a fresh `session` cookie from adventofcode.com");
	}
	if (!res.ok) {
		fail(`${init.method ?? "GET"} ${urlPath} → ${res.status}\n${body.trim().slice(0, 500)}`);
	}
	return body;
};

// html → markdown

const turndown = new TurndownService({
	headingStyle: "atx",
	codeBlockStyle: "fenced",
	bulletListMarker: "-",
})
	// AoC uses <em> for highlighted (not italic) text
	.addRule("em", { filter: "em", replacement: (content) => `**${content}**` })
	// <code><em>0</em></code> → **`0`** (markdown can't bold inside a code span)
	.addRule("emphasisedCode", {
		filter: (node) =>
			node.nodeName === "CODE" &&
			node.parentNode?.nodeName !== "PRE" &&
			node.firstChild?.nodeName === "EM",
		replacement: (_content, node) => `**\`${node.textContent}\`**`,
	})
	.addRule("absoluteLinks", {
		filter: (node) => node.nodeName === "A" && !!node.getAttribute("href"),
		replacement: (content, node) =>
			`[${content}](${new URL(node.getAttribute("href")!, BASE_URL).href})`,
	});

/** Puzzle articles plus "Your puzzle answer was …" lines; skips nav/share boilerplate. */
const toMarkdown = (html: string) =>
	`${turndown.turndown(
		[...html.matchAll(/<article\b[\s\S]*?<\/article>|<p>Your puzzle answer was[\s\S]*?<\/p>/g)]
			.map(([m]) => m)
			.join("\n"),
	)}\n`;

/** First fenced code block in the puzzle, which is usually the example input. */
const firstCodeBlock = (markdown: string) => markdown.match(/^```\n([\s\S]*?)\n```$/m)?.[1];

// --- commands -----------------------------------------------------------------

type Puzzle = ReturnType<typeof resolveDate>;

const save = async (d: Puzzle, name: string, content: string, flag = "w") => {
	await fs.mkdir(d.dir, { recursive: true });
	await fs.writeFile(new URL(name, d.dir), content, { flag });
	console.log(styleText("green", `wrote ${d.rel}/${name}`));
};

/** Saves puzzle.md and returns its markdown. */
const downloadPuzzle = async (d: Puzzle) => {
	const markdown = toMarkdown(await request(`/${d.year}/day/${d.day}`));
	await save(d, "puzzle.md", markdown);
	return markdown;
};

const downloadInput = async (d: Puzzle) =>
	save(d, "input.txt", await request(`/${d.year}/day/${d.day}/input`));

const scaffold = async (d: Puzzle, puzzleMarkdown: string) => {
	const sample = toLines(firstCodeBlock(puzzleMarkdown) ?? "");
	const sampleSrc = `[\n${sample.map((l) => `\t${JSON.stringify(l)},`).join("\n")}\n]`;

	const [solution, test] = await Promise.all(
		["solution.ts.sample", "solution.test.ts.sample"].map((f) =>
			fs.readFile(new URL(f, import.meta.url), "utf8"),
		),
	);
	const files = {
		"solution.ts": solution!,
		"solution.test.ts": test!.replaceAll("{{DAY}}", d.dd).replaceAll("{{SAMPLE}}", sampleSrc),
	};

	for (const [name, content] of Object.entries(files)) {
		try {
			await save(d, name, content, "wx");
		} catch (error) {
			if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
			console.log(styleText("yellow", `skip ${name} (exists)`));
		}
	}
};

const submit = async (d: Puzzle, part: string, answer: string) => {
	const html = await request(`/${d.year}/day/${d.day}/answer`, {
		method: "POST",
		headers: { "content-type": "application/x-www-form-urlencoded" },
		body: new URLSearchParams({ level: part, answer }).toString(),
	});
	const message = toMarkdown(html)
		.replace(/\s*\[Return to[\s\S]*$/, "")
		.trim();

	if (message.startsWith("That's the right answer")) {
		console.log(styleText("green", message));
		await downloadPuzzle(d);
	} else if (message.includes("answer too recently")) {
		console.log(styleText("yellow", message));
		process.exitCode = 2;
	} else {
		console.log(styleText("red", message));
		process.exitCode = 1;
	}
};

const usage = `usage:
  aoc new [day] [-y year]                 scaffold + download puzzle & input
  aoc download [day] [-y year]            re-download puzzle.md + input.txt
  aoc submit <1|2> <answer> [-d day] [-y year]`;

switch (command) {
	case "new":
	case "download": {
		const d = resolveDate(rest[0]);
		const [markdown] = await Promise.all([downloadPuzzle(d), downloadInput(d)]);
		if (command === "new") await scaffold(d, markdown);
		console.log(`\n${styleText("cyan", d.url)}`);
		break;
	}
	case "submit": {
		const [part, answer] = rest;
		if ((part !== "1" && part !== "2") || !answer) fail(usage);
		const d = resolveDate(undefined);
		await submit(d, part, answer);
		console.log(`\n${styleText("cyan", d.url)}`);
		break;
	}
	default:
		fail(usage);
}
