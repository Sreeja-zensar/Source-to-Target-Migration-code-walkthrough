package com.example.hmi.tests.plant;

import org.testng.Assert;
import org.testng.annotations.Test;

import javax.bluetooth.DiscoveryAgent;
import javax.bluetooth.LocalDevice;
import javax.bluetooth.RemoteDevice;

/** The picker's handheld terminal must be paired with the station. */
public class HandheldBluetoothTest {

    @Test
    public void handheldIsPaired() throws Exception {
        LocalDevice local = LocalDevice.getLocalDevice();
        RemoteDevice[] paired = local.getDiscoveryAgent().retrieveDevices(DiscoveryAgent.PREKNOWN);
        Assert.assertNotNull(paired, "No paired devices");
        boolean handheld = false;
        for (RemoteDevice d : paired) {
            if (d.getFriendlyName(false).startsWith("PICKER-")) {
                handheld = true;
            }
        }
        Assert.assertTrue(handheld, "Picker handheld is not paired");
    }
}
