package com.example.hmi.tests.plant;

import org.testng.Assert;
import org.testng.annotations.Test;
import org.usb4java.Context;
import org.usb4java.Device;
import org.usb4java.DeviceDescriptor;
import org.usb4java.DeviceList;
import org.usb4java.LibUsb;

/** The packing-station scale must be attached over USB. */
public class ScaleUsbTest {
    private static final short SCALE_VENDOR = 0x0922;

    @Test
    public void scaleIsAttached() {
        Context ctx = new Context();
        Assert.assertEquals(LibUsb.init(ctx), LibUsb.SUCCESS);
        DeviceList list = new DeviceList();
        try {
            Assert.assertTrue(LibUsb.getDeviceList(ctx, list) >= 0);
            boolean found = false;
            for (Device d : list) {
                DeviceDescriptor desc = new DeviceDescriptor();
                LibUsb.getDeviceDescriptor(d, desc);
                if (desc.idVendor() == SCALE_VENDOR) {
                    found = true;
                }
            }
            Assert.assertTrue(found, "Scale not found on USB");
        } finally {
            LibUsb.freeDeviceList(list, true);
            LibUsb.exit(ctx);
        }
    }
}
