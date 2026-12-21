/**
 * Builds a multiplication table whose header and row labels are prime numbers.
 *
 * @param {number[]} primeNumbers - Prime values used by the table.
 * @returns {(number|string)[][]} Table containing the header and products.
 */
export function generateMultiplicationTable(primeNumbers) {
    const table = [];

    // The first cell is blank because it has no associated row or column label.
    const header = [""];

    for (const primeNumber of primeNumbers) {
        header.push(primeNumber);
    }

    table.push(header);

    for (const rowPrimeNumber of primeNumbers) {
        const row = [rowPrimeNumber];

        for (const columnPrimeNumber of primeNumbers) {
            row.push(rowPrimeNumber * columnPrimeNumber);
        }

        table.push(row);
    }

    return table;
}

/**
 * Formats and prints a multiplication table in aligned columns.
 *
 * @param {(number|string)[][]} table - Table to print.
 * @returns {void}
 */
export function printTable(table) {
    // The largest bottom-right value determines the width of every column.
    const lastRow = table[table.length - 1];
    const largestNumber = lastRow[lastRow.length - 1];
    const columnWidth = String(largestNumber).length + 2;

    for (const row of table) {
        const formattedRow = [];

        for (const value of row) {
            const stringValue = String(value);
            const paddedValue = stringValue.padStart(columnWidth);

            formattedRow.push(paddedValue);
        }

        console.log(formattedRow.join("|"));
    }
}