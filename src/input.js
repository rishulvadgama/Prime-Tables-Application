import readline from "node:readline/promises";

export async function input(promptMessage) {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    const value = await rl.question(promptMessage);

    rl.close();

    return value; 
}