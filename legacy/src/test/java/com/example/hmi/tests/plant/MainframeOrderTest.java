package com.example.hmi.tests.plant;

import org.testng.Assert;
import org.testng.annotations.Test;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.PrintWriter;

/** An order placed in the portal must show in the mainframe order screen (s3270 / tn3270). */
public class MainframeOrderTest {

    private static String send(PrintWriter in, BufferedReader out, String command) throws Exception {
        in.println(command);
        in.flush();
        StringBuilder screen = new StringBuilder();
        String line;
        while ((line = out.readLine()) != null && !line.equals("ok")) {
            screen.append(line).append('\n');
        }
        return screen.toString();
    }

    @Test
    public void orderVisibleOnTerminal3270() throws Exception {
        Process s3270 = new ProcessBuilder("s3270", "-model", "3279-2").start();
        PrintWriter in = new PrintWriter(s3270.getOutputStream());
        BufferedReader out = new BufferedReader(new InputStreamReader(s3270.getInputStream()));
        try {
            send(in, out, "Connect(tn3270://mainframe.example.local:23)");
            send(in, out, "String(\"ORDINQ\")");
            send(in, out, "Enter");
            send(in, out, "String(\"1042\")");
            send(in, out, "Enter");
            String screen = send(in, out, "Ascii");
            Assert.assertTrue(screen.contains("ORDER 1042  STATUS: RELEASED"));
        } finally {
            send(in, out, "Quit");
            s3270.destroy();
        }
    }
}
