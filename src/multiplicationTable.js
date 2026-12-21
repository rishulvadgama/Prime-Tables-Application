export function generateMultiplicationTable(primeNumbers) {
    const table = [];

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

export function formatTable(table) {
    const lastRow = table[table.length - 1];
    const largestNumber = lastRow[lastRow.length - 1];
    const columnWidth = String(largestNumber).length + 2;

    const formattedTable = [];

    for (const row of table) {
        const formattedRow = [];

        for (const value of row) {
            const stringValue = String(value);
            const paddedValue = stringValue.padStart(columnWidth);

            formattedRow.push(paddedValue);
        }

        formattedTable.push(formattedRow);
    }

    return formattedTable.join("\n");
}