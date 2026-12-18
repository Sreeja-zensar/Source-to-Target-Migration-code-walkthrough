/**
 * LegacyConsoleLaunchTest: kept as is, because it launches a Java WebStart application (.jnlp), which Playwright can't drive.
 *   The original runs unchanged in its own framework: legacy/src/test/java/com/example/hmi/tests/plant/LegacyConsoleLaunchTest.java
 * These tests are pending (test.fixme): they are reported as not run, never as passed.
 */
import { test } from '@playwright/test';

test.describe('LegacyConsoleLaunchTest', () => {
  test.fixme('consoleLaunchesFromJnlp', async () => {});
});
