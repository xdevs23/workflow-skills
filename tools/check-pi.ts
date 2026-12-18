// SPDX-License-Identifier: MIT
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { parseFrontmatter } from "@earendil-works/pi-coding-agent";

const root = resolve(import.meta.dirname, "..");
const problems: string[] = [];
const record = process.argv.includes("--record");

const MAX_NAME_LENGTH = 64;
const MAX_DESCRIPTION_LENGTH = 1024;
const PI_ONLY_SKILLS = ["running-reviews"];
const SKILLS_LEFT_OUT = [
	"babysit-pr",
	"machine-resources",
	"report-plugin-issues",
	"running-copy-phase",
	"todo-md",
];
const AGENTS_LEFT_OUT = ["copy-critic", "copy-source-verify", "copywriter", "lead"];
const GUIDE = "visual-verification/implementation-guide";
const PI_SKILLS = "./pi/skills";
const PI_EXTENSION = "./pi/extensions/subagent/index.ts";
const SOURCES_FILE = "tools/pi-sources.json";
const FORBIDDEN_TEXT = ["workflow-skills:", "mcp__workflow-skills__"];
const BACKTICKED_NAME = /`([a-z][a-z0-9-]*)`/g;
const HYPHENATED_WORD = /(?<![\w`-])([a-z][a-z0-9]*(?:-[a-z0-9]+)+)(?![\w`-])/g;

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

function directoryNames(dir: string): string[] {
	return readdirSync(dir, { withFileTypes: true })
		.filter((entry) => entry.isDirectory())
		.map((entry) => entry.name)
		.sort();
}

function markdownNames(dir: string): string[] {
	return readdirSync(dir, { withFileTypes: true })
		.filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
		.map((entry) => entry.name.slice(0, -3))
		.sort();
}

function filesUnder(dir: string): string[] {
	return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) return filesUnder(path);
		return entry.isFile() ? [path] : [];
	});
}

function markdownFiles(dir: string): string[] {
	return filesUnder(dir).filter((path) => path.endsWith(".md"));
}

function gitHash(args: string[], input?: string): string | null {
	const result = spawnSync("git", args, { cwd: root, encoding: "utf8", input });
	return result.status === 0 ? result.stdout.trim() : null;
}

function hashPath(path: string): string | null {
	const target = join(root, path);
	if (!existsSync(target)) return null;
	if (statSync(target).isFile()) return gitHash(["hash-object", "--", target]);
	const hashes = filesUnder(target).map((file) => gitHash(["hash-object", "--", file]) ?? "missing");
	return gitHash(["hash-object", "--stdin"], `${hashes.join("\n")}\n`);
}

function frontmatter(file: string): Record<string, unknown> | null {
	let parsed: { frontmatter: Record<string, unknown>; body: string };
	try {
		parsed = parseFrontmatter(readFileSync(file, "utf8"));
	} catch (error) {
		const message = error instanceof Error ? error.message.split("\n")[0] : String(error);
		problems.push(`${relative(root, file)} has frontmatter that is invalid YAML: ${message}`);
		return null;
	}
	if (!isRecord(parsed.frontmatter)) {
		problems.push(`${relative(root, file)} has frontmatter that is not a mapping.`);
		return null;
	}
	return parsed.frontmatter;
}

function requiredText(front: Record<string, unknown>, key: string, file: string): string {
	const value = front[key];
	if (typeof value !== "string" || value.trim() === "") {
		problems.push(`${relative(root, file)} does not set ${key}.`);
		return "";
	}
	return value;
}

function checkName(name: string, expected: string, file: string): void {
	if (name !== expected) {
		problems.push(`${relative(root, file)} declares the name ${name} instead of ${expected}.`);
	}
	if (name.length > MAX_NAME_LENGTH) {
		problems.push(`${relative(root, file)} has a name longer than ${MAX_NAME_LENGTH} characters.`);
	}
	if (!/^[a-z0-9-]+$/.test(name) || name.startsWith("-") || name.endsWith("-") || name.includes("--")) {
		problems.push(`${relative(root, file)} has a name that Pi rejects.`);
	}
}

function checkDescription(description: string, file: string): void {
	if (description.length > MAX_DESCRIPTION_LENGTH) {
		problems.push(`${relative(root, file)} has a description longer than ${MAX_DESCRIPTION_LENGTH} characters.`);
	}
}

const sourceSkills = directoryNames(join(root, "skills"));
const piSkills = directoryNames(join(root, "pi/skills"));
const sourceAgents = markdownNames(join(root, "claude-code/agents"));
const piAgents = markdownNames(join(root, "pi/agents"));
const piNames = new Set([...piSkills, ...piAgents]);
const repositoryNames = new Set([
	...sourceSkills,
	...sourceAgents,
	...directoryNames(join(root, "claude-code/skills")),
]);

for (const name of piSkills) {
	const file = join(root, "pi/skills", name, "SKILL.md");
	if (!existsSync(file)) {
		problems.push(`pi/skills/${name} does not contain SKILL.md.`);
		continue;
	}
	const front = frontmatter(file);
	if (!front) continue;
	checkName(requiredText(front, "name", file), name, file);
	checkDescription(requiredText(front, "description", file), file);
	if (!sourceSkills.includes(name) && !PI_ONLY_SKILLS.includes(name)) {
		problems.push(`The Pi skill ${name} lacks a source with the same name in skills/.`);
	}
}

for (const name of sourceSkills) {
	if (!piSkills.includes(name) && !SKILLS_LEFT_OUT.includes(name)) {
		problems.push(
			`The skill ${name} in skills/ is neither copied to pi/skills nor listed in SKILLS_LEFT_OUT in tools/check-pi.ts.`,
		);
	}
}

for (const name of piAgents) {
	const file = join(root, "pi/agents", `${name}.md`);
	const front = frontmatter(file);
	if (!front) continue;
	checkName(requiredText(front, "name", file), name, file);
	checkDescription(requiredText(front, "description", file), file);
	const tools = front.tools;
	const listed = Array.isArray(tools) ? tools : typeof tools === "string" ? tools.split(",") : [];
	for (const tool of listed) {
		if (typeof tool !== "string" || !/^[a-z0-9_*-]+$/.test(tool.trim())) {
			problems.push(
				`The agent pi/agents/${name}.md lists the tool ${String(tool)}, which contains characters that Pi tool names do not use.`,
			);
		}
	}
	if (!sourceAgents.includes(name)) {
		problems.push(`The Pi agent ${name} lacks a source with the same name in claude-code/agents/.`);
	}
}

for (const name of sourceAgents) {
	if (!piAgents.includes(name) && !AGENTS_LEFT_OUT.includes(name)) {
		problems.push(
			`The agent ${name} in claude-code/agents/ is neither copied to pi/agents nor listed in AGENTS_LEFT_OUT in tools/check-pi.ts.`,
		);
	}
}

const piFiles = [...markdownFiles(join(root, "pi/skills")), ...markdownFiles(join(root, "pi/agents"))];
for (const file of piFiles) {
	const text = readFileSync(file, "utf8");
	const shown = relative(root, file);
	for (const forbidden of FORBIDDEN_TEXT) {
		if (text.includes(forbidden)) problems.push(`${shown} contains ${forbidden}.`);
	}
	for (const pattern of [BACKTICKED_NAME, HYPHENATED_WORD]) {
		for (const match of text.matchAll(pattern)) {
			const token = match[1];
			if (token === undefined) continue;
			if (repositoryNames.has(token) && !piNames.has(token)) {
				problems.push(`${shown} contains \`${token}\`, which the Pi package lacks.`);
			}
		}
	}
}

const sourceGuide = join(root, "skills", GUIDE);
const piGuide = join(root, "pi/skills", GUIDE);
if (existsSync(sourceGuide) && existsSync(piGuide)) {
	const sourceGuideFiles = markdownNames(sourceGuide);
	const piGuideFiles = markdownNames(piGuide);
	for (const name of sourceGuideFiles) {
		const piFile = join(piGuide, `${name}.md`);
		if (!existsSync(piFile)) {
			problems.push(`pi/skills/${GUIDE}/${name}.md is missing.`);
			continue;
		}
		const source = readFileSync(join(sourceGuide, `${name}.md`), "utf8").replaceAll("workflow-skills:", "");
		if (source !== readFileSync(piFile, "utf8")) {
			problems.push(`pi/skills/${GUIDE}/${name}.md differs from the source beyond the package prefix.`);
		}
	}
	for (const name of piGuideFiles) {
		if (!sourceGuideFiles.includes(name)) problems.push(`pi/skills/${GUIDE}/${name}.md does not match a source file.`);
	}
} else {
	problems.push(`The implementation guide is missing in skills/${GUIDE} or pi/skills/${GUIDE}.`);
}

function currentSources(): Record<string, { hash: string; copies: string[] }> {
	const copies = new Map<string, string[]>();
	for (const name of piSkills) {
		if (sourceSkills.includes(name)) copies.set(`skills/${name}`, [`pi/skills/${name}`]);
	}
	for (const name of piAgents) {
		if (sourceAgents.includes(name)) copies.set(`claude-code/agents/${name}.md`, [`pi/agents/${name}.md`]);
	}
	copies.set("skills/machine-resources", ["pi/skills/verifying-work"]);

	const sources: Record<string, { hash: string; copies: string[] }> = {};
	for (const source of [...copies.keys()].sort()) {
		sources[source] = { hash: hashPath(source) ?? "missing", copies: copies.get(source) ?? [] };
	}
	return sources;
}

if (record) {
	writeFileSync(join(root, SOURCES_FILE), `${JSON.stringify(currentSources(), null, 2)}\n`);
	console.log(`Recorded the source hashes in ${SOURCES_FILE}.`);
	process.exit(0);
}

const sourcesFile = join(root, SOURCES_FILE);
if (!existsSync(sourcesFile)) {
	problems.push(`${SOURCES_FILE} is missing. Run bun tools/check-pi.ts --record after syncing the copies.`);
} else {
	const recorded: unknown = JSON.parse(readFileSync(sourcesFile, "utf8"));
	const expected = currentSources();
	const recordedSources = isRecord(recorded) ? recorded : {};
	for (const [source, entry] of Object.entries(expected)) {
		const recordedEntry = recordedSources[source];
		if (!isRecord(recordedEntry) || JSON.stringify(recordedEntry) !== JSON.stringify(entry)) {
			problems.push(
				`The source ${source} changed since ${entry.copies.join(", ")} were synced. Update the copies and run bun tools/check-pi.ts --record.`,
			);
		}
	}
	for (const source of Object.keys(recordedSources)) {
		if (!(source in expected)) problems.push(`${SOURCES_FILE} lists ${source}, which has no copy.`);
	}
}

const manifest: unknown = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const piKey = isRecord(manifest) && isRecord(manifest.pi) ? manifest.pi : {};
if (JSON.stringify(piKey.skills) !== JSON.stringify([PI_SKILLS])) {
	problems.push(`The pi key in package.json must list exactly ${PI_SKILLS} under skills.`);
}
if (JSON.stringify(piKey.extensions) !== JSON.stringify([PI_EXTENSION])) {
	problems.push(`The pi key in package.json must list exactly ${PI_EXTENSION} under extensions.`);
}
for (const entry of [PI_SKILLS, PI_EXTENSION]) {
	if (!existsSync(join(root, entry))) problems.push(`package.json lists ${entry}, which does not exist.`);
}

const versions = [".claude-plugin/plugin.json", ".antigravity-plugin/plugin.json", "package.json"].map((file) => {
	const parsed: unknown = JSON.parse(readFileSync(join(root, file), "utf8"));
	return isRecord(parsed) ? parsed.version : undefined;
});
if (versions.some((version) => typeof version !== "string") || new Set(versions).size !== 1) {
	problems.push(
		`The versions in .claude-plugin/plugin.json, .antigravity-plugin/plugin.json and package.json differ: ${versions.join(", ")}.`,
	);
}

if (problems.length > 0) {
	for (const problem of problems) console.error(problem);
	process.exit(1);
}
console.log(`Pi package: ${piSkills.length} skills and ${piAgents.length} agents checked.`);
