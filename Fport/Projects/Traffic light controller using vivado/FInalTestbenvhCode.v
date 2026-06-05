`timescale 1ns / 1ps

module tb_Traffic_Light_Controller;

    reg clk;
    reg rst;
    wire [2:0] light_N, light_E, light_S, light_W;
    wire [2:0] current_state;

    //====================================================
    // DUT Instantiation
    //====================================================
    Traffic_Light_Controller dut (
        .clk(clk),
        .rst(rst),
        .light_N(light_N),
        .light_E(light_E),
        .light_S(light_S),
        .light_W(light_W),
        .current_state(current_state)
    );

    //====================================================
    // Clock Generation
    //====================================================
    initial begin
        clk = 0;
        forever #1 clk = ~clk; // 2ns clock period
    end

    //====================================================
    // Reset and Simulation Duration
    //====================================================
    initial begin
        rst = 1;
        #2; rst = 0;
        #3000; // Run long enough to show multiple full cycles
        $stop;
    end

    //====================================================
    // Display in Console
    //====================================================
    initial begin
        $display("---------------------------------------------------------------");
        $display("Time(ns) | State | North | East | South | West ");
        $display("---------------------------------------------------------------");
        $monitor("%8t |   %0d   |  %b   |  %b  |  %b  |  %b",
                 $time, current_state, light_N, light_E, light_S, light_W);
    end

    //====================================================
    // Dump Waveform
    //====================================================
    initial begin
        $dumpfile("traffic_light.vcd");
        $dumpvars(0, tb_Traffic_Light_Controller);
    end

endmodule
