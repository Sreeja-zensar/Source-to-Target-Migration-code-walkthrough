package com.example.hmi.tests.plant;

import org.testng.Assert;
import org.testng.annotations.Test;

import java.util.concurrent.TimeUnit;

/** The legacy line-control console still ships as a Java WebStart app. */
public class LegacyConsoleLaunchTest {

    @Test
    public void consoleLaunchesFromJnlp() throws Exception {
        Process console = new ProcessBuilder("javaws", "-wait", "https://plant.example.local/console/linecontrol.jnlp").start();
        boolean exited = console.waitFor(60, TimeUnit.SECONDS);
        Assert.assertTrue(exited, "javaws did not finish");
        Assert.assertEquals(console.exitValue(), 0, "Line-control console failed to start");
    }
}
