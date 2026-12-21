import readline from "node:readline/promises";

/**
 * Requests a value from the user through the terminal.
 *
 * @param {string} promptMessage - Message displayed before reading input.
 * @returns {Promise<string>} The text entered by the user.
 */
export async function input(promptMessage) {
    // Create a separate readline interface for standard input/output.
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    const value = await rl.question(promptMessage);

    // Close the interface once the answer has been received.
    rl.close();

    return value;
}