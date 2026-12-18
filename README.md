# Plant HMI Suite

The web operator portal (Selenium) plus checks against the plant floor equipment.

Expected migration result (target: Playwright TS):
- LoginTest, LoginPage, InventoryPage, BaseTest: migrated
- ConveyorPlcTest (Modbus / j2mod): NOT migrated - kept as is
- ScaleUsbTest (usb4java): NOT migrated - kept as is
- HandheldBluetoothTest (javax.bluetooth): NOT migrated - kept as is
- MainframeOrderTest (3270 terminal): NOT migrated - kept as is
- LegacyConsoleLaunchTest (Java WebStart .jnlp): NOT migrated - kept as is
