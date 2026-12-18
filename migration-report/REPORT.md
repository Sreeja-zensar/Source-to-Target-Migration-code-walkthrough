# Migration report

- Job: `20656da2-763d-4475-b6e2-5db6cd5ca4fc`
- Migration: `selenium-java+testng->playwright-ts`
- Transformer version: `0.1.0+48fbf08886f2+sp4`
- Generated: 2026-12-18T09:15:12.412Z

## Summary

Result: 4 migrated · 0 to review · 5 kept as is · 0 not migrated

| Units | Migrated | Needs review | Kept as is | Failed | Skipped | Hand-off | From cache | Files (complete) | Assets copied |
|---|---|---|---|---|---|---|---|---|---|
| 9 | 4 | 0 | 5 | 0 | 0 | 0 | 3 | 10 (10) | 1 |

Validation: 0 feedback round(s), 0 unit(s) retried, 0 fixed by a retry, 1 written to the cache.

Kept as is: 5 unit(s) the target cannot drive (talks to a plc (modbus) 1, talks to a bluetooth device 1, java webstart app 1, mainframe terminal (3270) 1, talks to a usb device 1). Their original source is in legacy/ (see legacy/README.md), and each test has a pending placeholder (test.fixme). No model calls were spent on them.

Design pattern: Screenplay (`screenplay`). 0 unit(s) it applies to: 0 follow it, 0 did not (not delivered as migrated). Added by the agent: src/screenplay/core.ts, src/screenplay/actors.ts, src/screenplay/abilities.ts, src/screenplay/tasks.ts, src/screenplay/interactions.ts, src/screenplay/questions.ts.

Learned from people's corrections: 0 correction(s) usable, 0 of them applied by rule; 0 unit(s) guided by them, 0 fixed by them.

## Cost

- This run: 1 model call(s), 3936 input / 281 output tokens, $0.0267
- Job budget: $0.0267 of $25 spent, 4217 of 2000000 tokens
- Cache (tenant): 811 hit(s), about 107451 tokens saved, 256 validated result(s) written
- How units were produced: rule 1, rule+llm 3, none 5
- Review queue: 0 unit(s) waiting, 0 approved

| Layer | Model calls | Cost (USD) | Note |
|---|---|---|---|
| 1 · Client input | 0 | 0.0000 | no model calls |
| 2 · Ingestion & static analysis | 0 | 0.0000 | no model calls (parsers) |
| 3 · Cache-first lookup | 0 | 0.0000 | 3 unit(s) answered from the cache, no model call |
| 4 · Retrieval & context | 0 | 0.0000 | no model calls (retrieval and budgeting) |
| 5 · Guardrails before the model | 0 | 0.0000 | no model calls |
| 6 · LLM orchestration | 1 | 0.0267 | first answers |
| 7 · Guardrails after the model | 0 | 0.0000 | no model calls |
| 8 · Transformation engine | 0 | 0.0000 | 1 unit(s) produced by rules, no model call |
| 9 · Validation & feedback | 0 | 0.0000 | feedback retries |
| 10 · Output | 0 | 0.0000 | no model calls |

## Grounding

- Platform multi-dimensional RAG: 1 of 1 model-generated unit(s) grounded in it; 0 cached unit(s) were.
  - engineering: 1 distinct item(s)

## Project and type check

- Project files added (playwright-ts): package.json, playwright.config.ts, tsconfig.json, .env.example.
- npm packages added for the migrated code: none.
- Type check: compiles over 22 file(s).
- Type-checked only: the files parse, their relative imports resolve and their types check against the installed runner's type definitions. No test was run here (see the sandbox result).

## Units

| Source | Unit | Outcome | Target | Attempts | Grounding (RAG / all) | Notes |
|---|---|---|---|---|---|---|
| src/test/java/com/example/hmi/base/BaseTest.java | BaseTest | migrated (cache) | src/base/BaseTest.ts | 0 | 0 / 0 |  |
| src/test/java/com/example/hmi/pages/InventoryPage.java | InventoryPage | migrated (cache) | src/pages/InventoryPage.ts | 0 | 0 / 7 |  |
| src/test/java/com/example/hmi/pages/LoginPage.java | LoginPage | migrated (cache) | src/pages/LoginPage.ts | 0 | 0 / 7 |  |
| src/test/java/com/example/hmi/tests/LoginTest.java | LoginTest | migrated | tests/LoginTest.spec.ts | 1 | 1 / 5 |  |
| src/test/java/com/example/hmi/tests/plant/ConveyorPlcTest.java | ConveyorPlcTest | kept |  | 0 | 0 / 0 | out_of_reach |
| src/test/java/com/example/hmi/tests/plant/HandheldBluetoothTest.java | HandheldBluetoothTest | kept |  | 0 | 0 / 0 | out_of_reach |
| src/test/java/com/example/hmi/tests/plant/LegacyConsoleLaunchTest.java | LegacyConsoleLaunchTest | kept |  | 0 | 0 / 0 | out_of_reach |
| src/test/java/com/example/hmi/tests/plant/MainframeOrderTest.java | MainframeOrderTest | kept |  | 0 | 0 / 0 | out_of_reach |
| src/test/java/com/example/hmi/tests/plant/ScaleUsbTest.java | ScaleUsbTest | kept |  | 0 | 0 / 0 | out_of_reach |

## Assets

Copied: 1.

| Asset | Action | Not copied because |
|---|---|---|
| pom.xml | copy | replaced_by_scaffold |
| testng.xml | migrate | migration_not_automated |
