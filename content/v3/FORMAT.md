# SFA content pack v3: format (owner: SFA Platform)

All files are UTF-8 JSON. Every `Text` is `{ "fa": "...", "en": "..." }`, and the fields allow markdown (headings, lists, tables, bold). Persian comes from md/ and English is a translation. Set `"enReviewed": false` on a chapter until someone has checked its English.

## manifest.json
{
  "packVersion": "v3.0",
  "source": "Smart Financial Academy — Revised Lessons (v3.0)",
  "levels": [
    { "level": "L00", "stage": 0, "public": true,  "graded": false, "chapters": ["MCFX-L00-C01", "..."] },
    { "level": "L01", "stage": 1, "missionId": "M1", "graded": true, "chapters": ["MCFX-L01-C01", "..."] },
    ...
    { "level": "L06", "stage": 6, "advancedId": "A6", "graded": true, "chapters": [...] }
  ]
}
List chapters in teaching order. Use 6 to 12 chapters per level; the site reads the count from this list.

## chapters/<CODE>.json  (example: chapters/MCFX-L01-C03.json)
{
  "code": "MCFX-L01-C03", "level": "L01", "order": 3,
  "title": Text,
  "objectives": [Text],            // optional
  "body": Text,                    // required: the main lesson
  "workedExample": Text,           // optional, illustrative numbers only
  "riskExample": Text,             // optional, copy the chapter's own numbers as the source states them (risk is set per chapter, see rules.json)
  "trap": Text, "reality": Text,   // optional: the common mistake and the correction
  "exercises": [ { "prompt": Text, "selfCheck": Text | null } ],  // ungraded self-check, shown behind a "show answer" toggle
  "summary": Text,                 // optional
  "question": Text,                // one Socratic reflection question
  "selfReviewRubric": [Text],      // 2 to 4 short checks
  "sourceRefs": ["md/MCFX-L01-C03.md#worked example"],
  "gaps": ["..."],                 // anything the source doesn't cover; never fill it in
  "enReviewed": false
}
Leave out the colophon and any other source boilerplate.

## quizzes/<LEVEL>.quiz.json  (this is the public file: NO answers in it)
{ "level": "L01", "items": [ 10 x
  { "id": "L01-Q01", "kind": "mc" | "numeric" | "order",
    "prompt": Text,
    "options": [Text],             // mc: 4 options; order: the items to put in order; numeric: leave out
    "rationale": Text,             // shown after grading: explain the concept, never name the correct option or its index
    "remediationTopic": "kebab-case",
    "chapterRef": "MCFX-L01-C03" } ] }
L00 has no quiz.

## keys/<LEVEL>.key.json  (SERVER-ONLY: never paste it into chat, a room or a student-facing file)
{ "level": "L01",
  "answers":    { "L01-Q01": 2, "L01-Q04": "100", "L01-Q09": [2,0,1,3] },
  "provenance": { "L01-Q01": "md/MCFX-L01-C03.md#worked example" } }
mc: the 0-based option index; spread the correct answers across indices rather than always using 1. numeric: a decimal string. order: the correct order of option indices.
I turn these files into app/lib/academy/server/answerKeyData.ts, so nothing in keys/ ships to the client.

## homework/<LEVEL>.json  (practical, following DAILY_LOG_V1 with no rule changes)
{ "level": "L01",
  "dailyTask": Text,               // the spiral task for each Mon to Fri entry (at least 3 days count)
  "groundingChapters": ["MCFX-L01-C03"],
  "checklist": [Text],             // what a good entry contains
  "fridayPlanRequired": false,     // true only for L08/A8 (plan_policy)
  "riskDrill": Text | null,        // optional, illustrative numbers only
  "gaps": [] }
L00 has no homework.

## Validation
Before handing the pack over, run `python3 validate.py`, which I'll add to this folder. It checks the schema, that each level has 10 quiz items, that every key id matches a quiz id, that the public quiz files contain no answer fields, that every chapter in md/ is covered, and that every sourceRefs file exists.

## rules.json  (risk rules per level; the grader starts on the defaults until Kamyar approves the per-level rules)
{ "defaults": { "maxRiskPctPerTrade": "1.00", "stopRequirement": "HARD_STRUCTURAL", "mentalStopIsHardBlock": true, "minNetRR": "2.00" },
  "levels": { "L05": { "maxRiskPctPerTrade": "2.00",                 // optional overrides of the defaults
                       "situations": [ { "id": "L05-S1", "condition": Text, "riskPct": "2.00",
                                         "stopRule": Text, "rrRule": Text, "citation": "MCFX-L05-C04" } ] } } }
The code enforces only the numeric bounds for each level. The situations go into the Echo grading packet, where Mentor judges whether the student's choice was wise for the conditions. Students never see them as grading data.

## Repository loader

The example above is the pack author's sketch. The `rules.json` in this directory is the approved gate; do not edit its values. Private quiz keys are not stored here. `scripts/build-content-v3.mjs` reads `SFA_V3_KEYS_DIR` when that directory contains `*.key.json` and writes `app/lib/academy/server/v3AnswerKeyData.ts` with `import "server-only"`. A rebuild without that directory leaves the server key file unchanged.
