# Digital Reversi - Quality Evidence Toolkit

## Purpose

This toolkit supports the outstanding non-functional
requirements identified in the Software Engineering
Deliverables D3, D4 and D5.

## Tools

### 1. Human Performance Analyzer

File:
scripts/quality-evidence/human-performance.mjs

Input:
evidence/templates/human-actions.json

Measures 100 player-action durations and checks the
500 ms response-time target.

### 2. AI Difficulty Benchmark Analyzer

File:
scripts/quality-evidence/ai-benchmark.mjs

Input:
evidence/templates/ai-requests.json

Analyzes Easy, Medium and Hard AI request durations,
timeouts and invalid responses.

### 3. Game Reliability Analyzer

File:
scripts/quality-evidence/game-reliability.mjs

Input:
evidence/templates/game-runs.json

Analyzes 20 completed UI game records, unexpected
errors and duplicate results.

### 4. Usability Evaluation Analyzer

File:
scripts/quality-evidence/usability-analysis.mjs

Input:
evidence/templates/usability-users.json

Checks five first-time participants against the
three-minute task completion requirement.

## Running the tools

From the project root:

node scripts/quality-evidence/human-performance.mjs evidence/templates/human-actions.json

node scripts/quality-evidence/ai-benchmark.mjs evidence/templates/ai-requests.json

node scripts/quality-evidence/game-reliability.mjs evidence/templates/game-runs.json

node scripts/quality-evidence/usability-analysis.mjs evidence/templates/usability-users.json

## Input policy

The JSON templates initially contain empty arrays.

Replace them with actual recorded measurements before
using the reports as project evidence.

Do not use synthetic data as real performance or
usability evidence.

## Limitations

These utilities analyze measurements; they do not
automatically generate human actions, AI requests,
completed games or real participants.

They do not replace manual browser and accessibility
testing.

## Deliverable Mapping

D3 NFR01 - Human performance
D3 NFR02 - AI performance
D3 NFR03 - Usability
D3 NFR04 - Game reliability
D4 - Release verification
D5 - Internal integration evidence

## Contributor

Zain Shahzad

## Review

Team review required before merging into main.
