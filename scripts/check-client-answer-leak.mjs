/**
 * After `npm run build`, fail if a v3 answer value or the server key module
 * appears in the client static bundle or in public quiz JSON.
 * Reports item ids only. Never prints answer values.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const repo = new URL("..", import.meta.url).pathname;
const staticRoot = join(repo, ".next/static");
const keyFile = join(repo, "app/lib/academy/server/v3AnswerKeyData.ts");
const publicQuizDir = join(repo, "content/v3/quizzes");
const publicGenerated = [
  "v3Manifest.ts",
  "v3Chapters.ts",
  "v3PublicL00.ts",
  "v3Quizzes.ts",
  "v3Homework.ts",
  "v3RiskRules.ts",
].map((name) => join(repo, "app/lib/academy/generated", name));

const FORBIDDEN = ["answer", "answers", "correct", "correctAnswer", "correctIndex", "key", "solution"];
const MARKERS = ["V3_QUIZ_ANSWER_KEY", "V3_QUIZ_PROVENANCE", "QUIZ_ANSWER_KEY", "QUIZ_PROVENANCE"];

function walkFiles(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walkFiles(path, out);
    else if (/\.(js|css|json|txt|ts)$/.test(name)) out.push(path);
  }
  return out;
}

function walkKeys(value, visit) {
  if (Array.isArray(value)) value.forEach((item) => walkKeys(item, visit));
  else if (value && typeof value === "object") {
    for (const [name, child] of Object.entries(value)) {
      visit(name);
      walkKeys(child, visit);
    }
  }
}

function parseKey(source) {
  const answers = {};
  const re = /^\s*"((?:L0[1-8])-Q\d+)":\s+(\[[^\]]*\]|-?\d+(?:\.\d+)?|"(?:\\.|[^"\\])*")/gm;
  for (const match of source.matchAll(re)) {
    answers[match[1]] = JSON.parse(match[2]);
  }
  return answers;
}

const hits = [];
const keySource = readFileSync(keyFile, "utf8");
if (!keySource.startsWith('import "server-only"')) hits.push("v3AnswerKeyData.ts is missing import server-only");
const answers = parseKey(keySource);
if (Object.keys(answers).length !== 80) hits.push(`expected 80 v3 answers, parsed ${Object.keys(answers).length}`);

const publicParts = [];
const quizResidue = [];
function authoredCopy(value) {
  const copy = JSON.parse(JSON.stringify(value));
  walkKeys(copy, () => {});
  const strings = [];
  const collect = (node) => {
    if (typeof node === "string") strings.push(node);
    else if (Array.isArray(node)) node.forEach(collect);
    else if (node && typeof node === "object") Object.values(node).forEach(collect);
  };
  collect(copy);
  return strings.join("\n");
}
for (const file of walkFiles(publicQuizDir)) {
  const text = readFileSync(file, "utf8");
  const parsed = JSON.parse(text);
  const forbidden = [];
  walkKeys(parsed, (name) => {
    if (FORBIDDEN.includes(name)) forbidden.push(name);
  });
  if (forbidden.length) hits.push(`${file} has answer-like fields`);
  publicParts.push(authoredCopy(parsed));
  quizResidue.push(text.replace(/"(?:prompt|options|rationale|remediationTopic|chapterRef|id|kind|level|title|fa|en)"\s*:\s*"(?:\\.|[^"\\])*"/g, ""));
}
for (const file of publicGenerated) {
  const text = readFileSync(file, "utf8");
  publicParts.push(text);
  for (const marker of MARKERS) {
    if (text.includes(marker)) hits.push(`${marker} in ${file}`);
  }
  if (/"L0[1-8]-Q\d+":/.test(text)) hits.push(`answer-key object shape in ${file}`);
}
for (const dir of ["chapters", "homework"]) {
  for (const file of walkFiles(join(repo, "content/v3", dir))) publicParts.push(readFileSync(file, "utf8"));
}
const corpus = publicParts.join("\n");
const residue = quizResidue.join("\n");

const clientFiles = walkFiles(staticRoot);
const client = clientFiles.map((file) => readFileSync(file, "utf8")).join("\n");
for (const marker of MARKERS) {
  if (client.includes(marker)) hits.push(`${marker} in client bundle`);
}
if (/"L0[1-8]-Q\d+":/.test(client)) hits.push("answer-key object shape in client bundle");

for (const [id, value] of Object.entries(answers)) {
  const serialized = JSON.stringify(value);
  if (serialized.length < 3) continue;
  if (corpus.includes(serialized)) continue;
  if (client.includes(serialized)) hits.push(`${id} value in client bundle`);
  if (residue.includes(serialized)) hits.push(`${id} value in public quiz JSON`);
}

if (hits.length) {
  console.error(hits.join("\n"));
  process.exit(1);
}
console.log(`client bundle and public quizzes: ${Object.keys(answers).length} v3 answers checked, no leak`);
