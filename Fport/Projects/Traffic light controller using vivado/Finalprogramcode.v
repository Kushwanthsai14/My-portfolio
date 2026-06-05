`timescale 1ns / 1ps

module Traffic_Light_Controller(
    input clk,
    input rst,
    output reg [2:0] light_N, // North
    output reg [2:0] light_E, // East
    output reg [2:0] light_S, // South
    output reg [2:0] light_W, // West
    output reg [2:0] current_state // For waveform & monitoring
);

    //====================================================
    // State Encoding
    //====================================================
    parameter N_GREEN = 3'd0, N_YELLOW = 3'd1,
              E_GREEN = 3'd2, E_YELLOW = 3'd3,
              S_GREEN = 3'd4, S_YELLOW = 3'd5,
              W_GREEN = 3'd6, W_YELLOW = 3'd7;

    reg [2:0] state, next_state;
    reg [23:0] timer;

    //====================================================
    // Timing Parameters (for waveform visibility)
    //====================================================
    parameter GREEN_TIME  = 24'd50;  // Green lasts 50 cycles
    parameter YELLOW_TIME = 24'd20;  // Yellow lasts 20 cycles

    //====================================================
    // State Transition with Timer
    //====================================================
    always @(posedge clk or posedge rst) begin
        if (rst) begin
            state <= N_GREEN;
            timer <= 0;
        end 
        else begin
            timer <= timer + 1;

            case (state)
                N_GREEN, E_GREEN, S_GREEN, W_GREEN: begin
                    if (timer >= GREEN_TIME) begin
                        timer <= 0;
                        state <= next_state;
                    end
                end

                N_YELLOW, E_YELLOW, S_YELLOW, W_YELLOW: begin
                    if (timer >= YELLOW_TIME) begin
                        timer <= 0;
                        state <= next_state;
                    end
                end
            endcase
        end
    end

    //====================================================
    // Next State Logic
    //====================================================
    always @(*) begin
        case (state)
            N_GREEN:   next_state = N_YELLOW;
            N_YELLOW:  next_state = E_GREEN;
            E_GREEN:   next_state = E_YELLOW;
            E_YELLOW:  next_state = S_GREEN;
            S_GREEN:   next_state = S_YELLOW;
            S_YELLOW:  next_state = W_GREEN;
            W_GREEN:   next_state = W_YELLOW;
            W_YELLOW:  next_state = N_GREEN;
            default:   next_state = N_GREEN;
        endcase
    end

    //====================================================
    // Output Logic [Red, Yellow, Green]
    //====================================================
    always @(*) begin
        // Default all red
        light_N = 3'b100;
        light_E = 3'b100;
        light_S = 3'b100;
        light_W = 3'b100;

        case (state)
            N_GREEN:   light_N = 3'b001;
            N_YELLOW:  light_N = 3'b010;

            E_GREEN:   light_E = 3'b001;
            E_YELLOW:  light_E = 3'b010;

            S_GREEN:   light_S = 3'b001;
            S_YELLOW:  light_S = 3'b010;

            W_GREEN:   light_W = 3'b001;
            W_YELLOW:  light_W = 3'b010;
        endcase
    end

    //====================================================
    // Output current state for waveform
    //====================================================
    always @(posedge clk) begin
        current_state <= state;
    end

endmodule
