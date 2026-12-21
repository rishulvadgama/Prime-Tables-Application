import { generateMultiplicationTable, printTable } from "../src/multiplicationTable.js";

import { test } from "node:test";
import assert from "node:assert/strict";

// generateMultiplicationTable tests

test("Generate a table containing one prime number", () => {
    const primeNumbers = [2];

    const expected = [
        ["", 2],
        [2, 4]
    ];

    const actual = generateMultiplicationTable(primeNumbers);

    assert.deepEqual(actual, expected);
});

test("Generate a table containing three prime numbers", () => {
    const primeNumbers = [2, 3, 5];

    const expected = [
        ["", 2, 3, 5],
        [2, 4, 6, 10],
        [3, 6, 9, 15],
        [5, 10, 15, 25]
    ];

    const actual = generateMultiplicationTable(primeNumbers);

    assert.deepEqual(actual, expected);
});

test("Table contains the correct number of rows", () => {
    const primeNumbers = [2, 3, 5, 7, 11];
    const table = generateMultiplicationTable(primeNumbers);

    assert.equal(table.length, primeNumbers.length + 1);
});

test("Each row contains the correct number of columns", () => {
    const primeNumbers = [2, 3, 5, 7, 11];
    const table = generateMultiplicationTable(primeNumbers);

    for (const row of table) {
        assert.equal(row.length, primeNumbers.length + 1);
    }
});

test("The top-left cell is empty", () => {
    const table = generateMultiplicationTable([2, 3, 5]);

    assert.equal(table[0][0], "");
});

test("The header row contains all prime numbers", () => {
    const table = generateMultiplicationTable([2, 3, 5]);

    assert.deepEqual(table[0], ["", 2, 3, 5]);
});

test("The first column contains all prime numbers", () => {
    const primeNumbers = [2, 3, 5];
    const table = generateMultiplicationTable(primeNumbers);

    for (let i = 0; i < primeNumbers.length; i++) {
        assert.equal(table[i + 1][0], primeNumbers[i]);
    }
});

test("All multiplication results are correct", () => {
    const primeNumbers = [2, 3, 5, 7, 11];
    const table = generateMultiplicationTable(primeNumbers);

    for (let row = 1; row < table.length; row++) {
        for (let column = 1; column < table[row].length; column++) {
            const expected = table[row][0] * table[0][column];

            assert.equal(table[row][column], expected);
        }
    }
});

test("Generate an 11 by 11 table for ten prime numbers", () => {
    const primeNumbers = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
    const table = generateMultiplicationTable(primeNumbers);

    assert.equal(table.length, 11);

    for (const row of table) {
        assert.equal(row.length, 11);
    }

    assert.equal(table[10][10], 841);
});


// formatTable tests

// printTable tests

test("Print a table containing one prime number", (t) => {
    const table = [
        ["", 2],
        [2, 4]
    ];

    const consoleMock = t.mock.method(console, "log", () => {});

    printTable(table);

    assert.equal(consoleMock.mock.callCount(), 2);

    assert.equal(consoleMock.mock.calls[0].arguments[0], "   |  2");
    assert.equal(consoleMock.mock.calls[1].arguments[0], "  2|  4");
});

test("Print a table containing three prime numbers", (t) => {
    const table = [
        ["", 2, 3, 5],
        [2, 4, 6, 10],
        [3, 6, 9, 15],
        [5, 10, 15, 25]
    ];

    const consoleMock = t.mock.method(console, "log", () => {});

    printTable(table);

    const expected = [
        "    |   2|   3|   5",
        "   2|   4|   6|  10",
        "   3|   6|   9|  15",
        "   5|  10|  15|  25"
    ];

    assert.equal(consoleMock.mock.callCount(), expected.length);

    for (let i = 0; i < expected.length; i++) {
        const actual = consoleMock.mock.calls[i].arguments[0];

        assert.equal(actual, expected[i]);
    }
});

test("Print a table containing three-digit numbers", (t) => {
    const table = [
        ["", 2, 11],
        [2, 4, 22],
        [11, 22, 121]
    ];

    const consoleMock = t.mock.method(console, "log", () => {});

    printTable(table);

    const expected = [
        "     |    2|   11",
        "    2|    4|   22",
        "   11|   22|  121"
    ];

    assert.equal(consoleMock.mock.callCount(), expected.length);

    for (let i = 0; i < expected.length; i++) {
        const actual = consoleMock.mock.calls[i].arguments[0];

        assert.equal(actual, expected[i]);
    }
});

test("Each row is printed separately", (t) => {
    const table = [
        ["", 2, 3, 5],
        [2, 4, 6, 10],
        [3, 6, 9, 15],
        [5, 10, 15, 25]
    ];

    const consoleMock = t.mock.method(console, "log", () => {});

    printTable(table);

    assert.equal(consoleMock.mock.callCount(), table.length);
});

test("All printed rows have the same length", (t) => {
    const table = [
        ["", 2, 3, 5],
        [2, 4, 6, 10],
        [3, 6, 9, 15],
        [5, 10, 15, 25]
    ];

    const consoleMock = t.mock.method(console, "log", () => {});

    printTable(table);

    const firstRow = consoleMock.mock.calls[0].arguments[0];

    for (const call of consoleMock.mock.calls) {
        const row = call.arguments[0];

        assert.equal(row.length, firstRow.length);
    }
});