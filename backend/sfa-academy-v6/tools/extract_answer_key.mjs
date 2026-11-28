#!/usr/bin/env node
// Read-only: builds an answer key JSON from a local checkout of sfa-dashboard.
// Usage: node extract_answer_key.mjs <repoDir> [commitLabel] > answer-key.json
// Requires Node >= 22.6 (native TypeScript type stripping). Never writes into the repo.
import { mkdtempSync, readFileSync, writeFileSync, readdirSync, rmSync, mkdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { pathToFileURL } from "node:url";

const repo = process.argv[2];
const commit = process.argv[3] ?? null;
if (!repo) { console.error("usage: extract_answer_key.mjs <repoDir> [commit]"); process.exit(2); }
function stripServerOnly(code) {
  return code.replace(/^\s*import\s+["']server-only["'];?\s*\r?\n/gm, "");
}
const src = join(repo, "app/lib/academy");
const tmp = mkdtempSync(join(tmpdir(), "sfa-key-"));
function copyTree(dir, dest) {
  mkdirSync(dest, { recursive: true });
  for (const name of readdirSync(dir)) {
    if (name === "server" || name.endsWith(".test.ts") || name.endsWith(".test.tsx")) continue;
    const from = join(dir, name);
    if (statSync(from).isDirectory()) copyTree(from, join(dest, name));
    else if (name.endsWith(".ts")) {
      const code = stripServerOnly(readFileSync(from, "utf8")).replace(/from "(\.[^"]+)"/g, (m, spec) => spec.endsWith(".ts") ? m : `from "${spec}.ts"`);
      writeFileSync(join(dest, name), code);
    }
  }
}
copyTree(src, tmp);
const cur = await import(pathToFileURL(join(tmp, "curriculum.ts")).href);
const adv = await import(pathToFileURL(join(tmp, "advancedCurriculum.ts")).href);
const quizzes = await import(pathToFileURL(join(tmp, "assessmentVersion.ts")).href);
const answerSource=stripServerOnly(readFileSync(join(src,"server/answerKeyData.ts"),"utf8"));
writeFileSync(join(tmp,"answerKeyData.ts"),answerSource);
const {QUIZ_ANSWER_KEY}=await import(pathToFileURL(join(tmp,"answerKeyData.ts")).href);
const {itemHash, legacyItemHash, ITEM_HASH_VERSION}=await import(pathToFileURL(join(tmp,"quizHash.ts")).href);
const weeks=await import(pathToFileURL(join(tmp,"weekQuizzes.ts")).href);
const generatedKey = stripServerOnly(readFileSync(join(repo, "app/lib/academy/server/v3AnswerKeyData.ts"), "utf8"));
writeFileSync(join(tmp, "v3AnswerKeyData.ts"), generatedKey);
const { V3_QUIZ_ANSWER_KEY } = await import(pathToFileURL(join(tmp, "v3AnswerKeyData.ts")).href);
const hydrate=(items, key)=>items.map(i=>{ const answer=key[i.id]; if(answer===undefined) throw new Error("Missing private answer: "+i.id); return {...i,answer}; });
const LEGACY_BY_WEEK={M1:weeks.M1_QUIZ,M2:weeks.M2_QUIZ,M3:weeks.M3_QUIZ,M4:weeks.M4_QUIZ,M5:weeks.M5_QUIZ,A6:weeks.A6_QUIZ,A7:weeks.A7_QUIZ,A8:weeks.A8_QUIZ};

function readHmacSecret() {
  const file = process.env.SFA_QUIZ_ITEM_HMAC_FILE;
  const raw = file ? readFileSync(file, "utf8") : (process.env.SFA_QUIZ_ITEM_HMAC_KEY || "");
  const secret = String(raw).trim();
  if (secret.length < 32) {
    console.error("SFA_QUIZ_ITEM_HMAC_KEY or SFA_QUIZ_ITEM_HMAC_FILE is required (32+ characters). The value is not printed.");
    process.exit(2);
  }
  return secret;
}
const secret = readHmacSecret();

const out = { format: "sfa-answer-key", hashVersion: ITEM_HASH_VERSION, commit, assessmentCriteriaVersion: quizzes.ASSESSMENT_CRITERIA_VERSION, quizzes: {}, legacyQuizzes: {} };
const rowsFor = (items) => items.map((i) => {
  const mac = itemHash(i, secret);
  if (mac === legacyItemHash(i)) {
    console.error("item hash collided with the legacy unsalted digest");
    process.exit(1);
  }
  return { itemId: i.id, kind: i.kind, answer: i.answer, remediationTopic: i.remediationTopic, optionCount: i.options?.length ?? null, itemHash: mac, hashVersion: ITEM_HASH_VERSION };
});
const add = (quizId, items) => { out.quizzes[quizId] = rowsFor(items); };
const addLegacy = (quizId, items) => { out.legacyQuizzes[quizId] = rowsFor(items); };
for (const m of cur.missions) {
  add(m.id, hydrate(m.quiz, V3_QUIZ_ANSWER_KEY));
  addLegacy(m.id, hydrate(LEGACY_BY_WEEK[m.id], QUIZ_ANSWER_KEY));
}
for (const a of adv.advancedModules) {
  add(a.id, hydrate(a.quiz, V3_QUIZ_ANSWER_KEY));
  addLegacy(a.id, hydrate(LEGACY_BY_WEEK[a.id], QUIZ_ANSWER_KEY));
}
const packDir = join(repo, "content/v3");
const manifest = JSON.parse(readFileSync(join(packDir, "manifest.json"), "utf8"));
for (const level of manifest.levels) {
  if (!level.graded) continue;
  const quiz = JSON.parse(readFileSync(join(packDir, "quizzes", level.level + ".quiz.json"), "utf8"));
  const jsonKey = join(packDir, "keys", level.level + ".key.json");
  const fromJson = existsSync(jsonKey) ? JSON.parse(readFileSync(jsonKey, "utf8")).answers : null;
  const items = quiz.items.map((item) => {
    const answer = fromJson ? fromJson[item.id] : V3_QUIZ_ANSWER_KEY[item.id];
    if (answer === undefined) {
      console.error("Missing private answer for " + item.id);
      process.exit(1);
    }
    return { ...item, answer };
  });
  add(level.level, items);
}
process.stdout.write(JSON.stringify(out, null, 2) + "\n");

rmSync(tmp,{recursive:true,force:true});
