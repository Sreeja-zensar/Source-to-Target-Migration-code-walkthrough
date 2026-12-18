package com.example.hmi.tests.plant;

import com.example.hmi.base.BaseTest;
import com.ghgande.j2mod.modbus.facade.ModbusTCPMaster;
import com.ghgande.j2mod.modbus.procimg.Register;
import org.openqa.selenium.By;
import org.testng.Assert;
import org.testng.annotations.Test;

/** Starting the conveyor in the web portal must set the PLC run register. */
public class ConveyorPlcTest extends BaseTest {

    @Test
    public void startButtonSetsPlcRunFlag() throws Exception {
        driver.findElement(By.id("conveyor-start")).click();
        ModbusTCPMaster plc = new ModbusTCPMaster(System.getProperty("plc.host", "10.0.0.50"), 502);
        plc.connect();
        try {
            Register[] regs = plc.readMultipleRegisters(1, 40001, 2);
            Assert.assertEquals(regs[0].getValue(), 1, "Run flag not set on the PLC");
            Assert.assertTrue(regs[1].getValue() > 0, "Belt speed is zero");
        } finally {
            plc.disconnect();
        }
    }
}
