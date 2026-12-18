/**
 * HandheldBluetoothTest: kept as is, because it talks to a Bluetooth device, which Playwright can't drive.
 *   The original runs unchanged in its own framework: legacy/src/test/java/com/example/hmi/tests/plant/HandheldBluetoothTest.java
 * These tests are pending (test.fixme): they are reported as not run, never as passed.
 */
import { test } from '@playwright/test';

test.describe('HandheldBluetoothTest', () => {
  test.fixme('handheldIsPaired', async () => {});
});
