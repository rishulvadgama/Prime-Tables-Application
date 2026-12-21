import { input } from "./input.js";
import { validateUserInput } from "./validation.js";
import { generatePrimes } from "./primes.js";
import { generateMultiplicationTable, formatTable } from "./multiplicationTable.js";

import { styleText } from "node:util";

async function main() {
    while(true) {
        console.log(styleText(["bold", "cyan"], "\nPrime Tables Application\n"));

        let numberOfPrimes = parseInt(await input("Enter a positive whole number: "));

        if (validateUserInput(numberOfPrimes) == false) {
            console.log(styleText("red", "\nInvalid input, please enter a positive whole number, for example 1, 2 or 3."));

            continue;
        }

        const primeNumbersList = generatePrimes(numberOfPrimes);

        const table = generateMultiplicationTable(primeNumbersList);

        console.log(styleText("green", "\nTable Generated Successfully.\n"))

        console.log(formatTable(table));
    }
}

main();

