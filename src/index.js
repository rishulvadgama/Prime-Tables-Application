import readline from "node:readline/promises";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

function isPrime(number) {
    if (Number.isInteger(number) === false || number < 2) {
        return false;
    }

    for (let index = 2; index < number; index++) {
        if (number % index === 0) {
            return false;
        }
    }

    return true;
}

function validateUserInput(value) {
    if (Number.isInteger(value) == false || value < 1) {
        return false;
    }
    
    return true;
}

function printLinebreak() {
    console.log("\n");
}

function generateMultiplicationTable(primeNumbers) {
    const table = [];

    table.push(["", ...primeNumbers]);

    for (const rowPrimeNumber of primeNumbers) {
        const row = [rowPrimeNumber];

        for (const columnPrimeNumber of primeNumbers) {
            row.push(rowPrimeNumber * columnPrimeNumber);
        }

        table.push(row);
    }

    return table;
}

function formatTable(table) {
    const columnWidth = String(table.at(-1).at(-1)).length;

    return table.map(row =>
        row.map(value =>
            String(value).padStart(columnWidth)
        ).join(" | ")
    ).join("\n");
}

while (true) {
    printLinebreak();

    // Ask for a number and convert string to Int.
    let number = parseInt(await rl.question("Enter a positive whole number: "));

    printLinebreak();

    // Validate the input
    if (validateUserInput(number) == false) {
        // Display error to the user and start again
        console.log("Invalid input detected, please enter a positive whole number, for example 1, 2 or 3.");

        continue;
    }

    number = parseInt(number);

    // Get the list of prime numbers
    let primeNumbers = [];

    let current_position = 2;

    while (primeNumbers.length < number) {
        if (isPrime
        (current_position)) {
            primeNumbers.push(current_position);
        }

        current_position++;
    }

    const table = generateMultiplicationTable(primeNumbers);

    console.log(formatTable(table));
}

rl.close();

