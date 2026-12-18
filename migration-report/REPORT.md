# Migration report

- Job: `50b84ed1-9d31-48fd-8dfd-dfe5f2f88e86`
- Migration: `selenium-java+testng->playwright-ts`
- Transformer version: `0.1.0+48fbf08886f2+sp4`
- Generated: 2026-12-18T10:55:56.971Z

## Summary

Result: 12 migrated · 0 to review · 0 kept as is · 0 not migrated

| Units | Migrated | Needs review | Kept as is | Failed | Skipped | Hand-off | From cache | Files (complete) | Assets copied |
|---|---|---|---|---|---|---|---|---|---|
| 12 | 12 | 0 | 0 | 0 | 0 | 0 | 12 | 27 (27) | 1 |

Validation: 0 feedback round(s), 0 unit(s) retried, 0 fixed by a retry, 0 written to the cache.

Design pattern: Screenplay (`screenplay`). 0 unit(s) it applies to: 0 follow it, 0 did not (not delivered as migrated). Added by the agent: src/screenplay/core.ts, src/screenplay/actors.ts, src/screenplay/abilities.ts, src/screenplay/tasks.ts, src/screenplay/interactions.ts, src/screenplay/questions.ts.

Learned from people's corrections: 0 correction(s) usable, 0 of them applied by rule; 0 unit(s) guided by them, 0 fixed by them.

## Cost

- This run: 0 model call(s), 0 input / 0 output tokens, $0.0000
- Job budget: $0.0000 of $25 spent, 0 of 2000000 tokens
- Cache (tenant): 902 hit(s), about 128914 tokens saved, 294 validated result(s) written
- How units were produced: rule 1, rule+llm 10, llm 1
- Test data and DB scripts moved into the target layout: 2
- Review queue: 0 unit(s) waiting, 0 approved

| Layer | Model calls | Cost (USD) | Note |
|---|---|---|---|
| 1 · Client input | 0 | 0.0000 | no model calls |
| 2 · Ingestion & static analysis | 0 | 0.0000 | no model calls (parsers) |
| 3 · Cache-first lookup | 0 | 0.0000 | 12 unit(s) answered from the cache, no model call |
| 4 · Retrieval & context | 0 | 0.0000 | no model calls (retrieval and budgeting) |
| 5 · Guardrails before the model | 0 | 0.0000 | no model calls |
| 6 · LLM orchestration | 0 | 0.0000 | first answers |
| 7 · Guardrails after the model | 0 | 0.0000 | no model calls |
| 8 · Transformation engine | 0 | 0.0000 | 1 unit(s) produced by rules, no model call |
| 9 · Validation & feedback | 0 | 0.0000 | feedback retries |
| 10 · Output | 0 | 0.0000 | no model calls |

## Grounding

- Platform multi-dimensional RAG: 0 of 0 model-generated unit(s) grounded in it; 2 cached unit(s) were.
  - engineering: 1 distinct item(s)
  - framework: 2 distinct item(s)

## Project and type check

- Project files added (playwright-ts): package.json, playwright.config.ts, tsconfig.json, .env.example.
- npm packages added for the migrated code: pg.
- Type check: 48 error(s) over 34 file(s).
  - src/pages/BasePage.ts:18 TS2345 Argument of type 'Locator' is not assignable to parameter of type 'Target'.   Type 'Locator' provides no match for the signature '(page: Page): Locator'.
  - src/pages/BasePage.ts:22 TS2345 Argument of type 'Locator' is not assignable to parameter of type 'Target'.   Type 'Locator' provides no match for the signature '(page: Page): Locator'.
  - src/pages/BasePage.ts:26 TS2345 Argument of type 'Locator' is not assignable to parameter of type 'Target'.   Type 'Locator' provides no match for the signature '(page: Page): Locator'.
  - src/pages/BasePage.ts:30 TS2345 Argument of type 'Locator' is not assignable to parameter of type 'Target'.   Type 'Locator' provides no match for the signature '(page: Page): Locator'.
  - src/pages/BasePage.ts:34 TS2345 Argument of type 'Locator' is not assignable to parameter of type 'Target'.   Type 'Locator' provides no match for the signature '(page: Page): Locator'.
  - src/pages/CartPage.ts:10 TS7006 Parameter 'page' implicitly has an 'any' type.
  - src/pages/CheckoutPage.ts:14 TS7006 Parameter 'page' implicitly has an 'any' type.
  - src/pages/CheckoutPage.ts:20 TS7006 Parameter 'firstName' implicitly has an 'any' type.
  - src/pages/CheckoutPage.ts:20 TS7006 Parameter 'lastName' implicitly has an 'any' type.
  - src/pages/CheckoutPage.ts:20 TS7006 Parameter 'postalCode' implicitly has an 'any' type.
  - src/pages/cart-page/CartPageQuestions.ts:7 TS2339 Property 'all' does not exist on type 'Target'.
  - src/pages/cart-page/CartPageQuestions.ts:14 TS2339 Property 'all' does not exist on type 'Target'.
  - src/pages/cart-page/CartPageTargets.ts:5 TS2322 Type 'Locator' is not assignable to type 'Target'.   Type 'Locator' provides no match for the signature '(page: Page): Locator'.
  - src/pages/cart-page/CartPageTargets.ts:6 TS2322 Type 'Locator' is not assignable to type 'Target'.   Type 'Locator' provides no match for the signature '(page: Page): Locator'.
  - src/pages/cart-page/CartPageTargets.ts:7 TS2322 Type 'Locator' is not assignable to type 'Target'.   Type 'Locator' provides no match for the signature '(page: Page): Locator'.
  - src/pages/cart-page/CartPageTargets.ts:8 TS2322 Type 'Locator' is not assignable to type 'Target'.   Type 'Locator' provides no match for the signature '(page: Page): Locator'.
  - src/pages/checkout-page/CheckoutPageQuestions.ts:5 TS2314 Generic type 'Question<T>' requires 1 type argument(s).
  - src/pages/checkout-page/CheckoutPageQuestions.ts:6 TS2339 Property 'page' does not exist on type 'Page'.
  - src/pages/checkout-page/CheckoutPageQuestions.ts:8 TS2314 Generic type 'Question<T>' requires 1 type argument(s).
  - src/pages/checkout-page/CheckoutPageQuestions.ts:10 TS2339 Property 'page' does not exist on type 'Page'.
- Type-checked only: the files parse, their relative imports resolve and their types check against the installed runner's type definitions. No test was run here (see the sandbox result).

## Units

| Source | Unit | Outcome | Target | Attempts | Grounding (RAG / all) | Notes |
|---|---|---|---|---|---|---|
| src/test/java/com/demo/base/BaseTest.java | BaseTest | migrated (cache) | src/base/BaseTest.ts | 0 | 0 / 0 |  |
| src/test/java/com/demo/pages/BasePage.java | BasePage | migrated (cache) | src/pages/BasePage.ts | 0 | 0 / 3 |  |
| src/test/java/com/demo/pages/CartPage.java | CartPage | migrated (cache) | src/pages/CartPage.ts | 0 | 0 / 3 |  |
| src/test/java/com/demo/pages/CheckoutPage.java | CheckoutPage | migrated (cache) | src/pages/CheckoutPage.ts | 0 | 0 / 3 |  |
| src/test/java/com/demo/pages/InventoryPage.java | InventoryPage | migrated (cache) | src/pages/InventoryPage.ts | 0 | 0 / 3 |  |
| src/test/java/com/demo/pages/LoginPage.java | LoginPage | migrated (cache) | src/pages/LoginPage.ts | 0 | 0 / 5 |  |
| src/test/java/com/demo/tests/CheckoutTest.java | CheckoutTest | migrated (cache) | tests/CheckoutTest.spec.ts | 0 | 0 / 3 |  |
| src/test/java/com/demo/tests/LoginTest.java | LoginTest | migrated (cache) | tests/LoginTest.spec.ts | 0 | 3 / 6 |  |
| src/test/java/com/demo/tests/ProductTest.java | ProductTest | migrated (cache) | tests/ProductTest.spec.ts | 0 | 2 / 5 |  |
| src/test/java/com/demo/utils/ConfigReader.java | ConfigReader | migrated (cache) | src/utils/ConfigReader.ts | 0 | 0 / 4 |  |
| src/test/java/com/demo/utils/DBUtil.java | DBUtil | migrated (cache) | src/utils/DBUtil.ts | 0 | 0 / 3 |  |
| src/test/java/com/demo/utils/WaitUtils.java | WaitUtils | migrated (cache) | src/utils/WaitUtils.ts | 0 | 0 / 4 |  |

## Assets

Copied: 1.

| Asset | Action | Not copied because |
|---|---|---|
| pom.xml | copy | replaced_by_scaffold |
| src/test/resources/config.properties | migrate | migration_not_automated |
| src/test/resources/db/data.sql | migrate | relocated |
| src/test/resources/db/schema.sql | migrate | relocated |
| testng.xml | migrate | migration_not_automated |

## Warnings

- OUTPUT_COMPILE_ERRORS: The type check found 48 error(s) in the migrated project: see report.compile.
- DUPLICATE_PROJECT_COPY: "selenium-legacy-demo/" holds a second copy of the project; it was left out, so every file is migrated once. (selenium-legacy-demo/)
- SECRET_SUSPECTED: Possible secret (credential-assignment); the value is not stored (src/test/resources/config.properties:11)
- SECRET_SUSPECTED: Possible secret (credential-assignment); the value is not stored (src/test/resources/config.properties:14)
- DATASTORE_INFERRED: A sql data store seems to be used (from profile:jdbc, src/test/resources/db/data.sql, src/test/resources/db/schema.sql); attach a backend connection to migrate its data
