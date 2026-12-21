import { input } from "./input.js";
import { validateInput } from "./validation.js";
import { generatePrimes } from "./primes.js";
import { generateMultiplicationTable, printTable } from "./multiplicationTable.js";

import { styleText } from "node:util";

/**
 * Runs the interactive prime-table application repeatedly.
 *
 * @returns {Promise<void>}
 */
async function main() {
    while(true) {
        console.log(styleText(["bold", "cyan"], "\nPrime Tables Application\n"));

        const userInput = await input("Enter a positive whole number: ");
        const numberOfPrimes = Number(userInput);

        if (validateInput(numberOfPrimes) == false) {
            console.log(styleText("red", "\nInvalid input, please enter a positive whole number, for example 1, 2 or 3."));

            continue;
        }

        // Generate the requested primes and use them for both table axes.
        const primeNumbersList = generatePrimes(numberOfPrimes);
        const table = generateMultiplicationTable(primeNumbersList);

        console.log(styleText("green", "\nTable Generated Successfully.\n"))

        printTable(table);
    }
}

main();

