/**
 * MainframeOrderTest: kept as is, because it drives a mainframe green-screen terminal (3270), which Playwright can't drive.
 *   The original runs unchanged in its own framework: legacy/src/test/java/com/example/hmi/tests/plant/MainframeOrderTest.java
 * These tests are pending (test.fixme): they are reported as not run, never as passed.
 */
import { test } from '@playwright/test';

test.describe('MainframeOrderTest', () => {
  test.fixme('orderVisibleOnTerminal3270', async () => {});
});
