# Kept in the original framework (5 units)

Playwright drives browsers and web APIs. These units use hardware, the operating system or a desktop application, so they were kept unchanged instead of being rewritten into tests that could not do what they do.

They are Java tests: run them in the original project with its own build (Maven: `mvn test`; Gradle: `gradle test`).

Each kept test also has a pending placeholder in the migrated suite, so it shows as not run, never as passed.

To migrate one anyway, choose "Try AI anyway" for it in Review & fix.

| File | Unit | Why it was kept | Placeholder |
|---|---|---|---|
| src/test/java/com/example/hmi/tests/plant/ConveyorPlcTest.java | ConveyorPlcTest | talks to a PLC or controller over Modbus | tests/plant/ConveyorPlcTest.spec.ts |
| src/test/java/com/example/hmi/tests/plant/HandheldBluetoothTest.java | HandheldBluetoothTest | talks to a Bluetooth device | tests/plant/HandheldBluetoothTest.spec.ts |
| src/test/java/com/example/hmi/tests/plant/LegacyConsoleLaunchTest.java | LegacyConsoleLaunchTest | launches a Java WebStart application (.jnlp) | tests/plant/LegacyConsoleLaunchTest.spec.ts |
| src/test/java/com/example/hmi/tests/plant/MainframeOrderTest.java | MainframeOrderTest | drives a mainframe green-screen terminal (3270) | tests/plant/MainframeOrderTest.spec.ts |
| src/test/java/com/example/hmi/tests/plant/ScaleUsbTest.java | ScaleUsbTest | talks to a USB device | tests/plant/ScaleUsbTest.spec.ts |
