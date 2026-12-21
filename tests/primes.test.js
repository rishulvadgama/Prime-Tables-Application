import { isPrime, generatePrimes } from "../src/primes.js";

import { test } from "node:test";
import assert from "node:assert/strict";

// isPrime tests

test("Negative numbers are not prime", () => {
    assert.equal(isPrime(-5), false);
});

test("Zero is not prime", () => {
    assert.equal(isPrime(0), false);
});

test("One is not prime", () => {
    assert.equal(isPrime(1), false);
});

test("Two is prime", () => {
    assert.equal(isPrime(2), true);
});

test("Three is prime", () => {
    assert.equal(isPrime(3), true);
});

test("Four is not prime", () => {
    assert.equal(isPrime(4), false);
});

test("Nine is not prime", () => {
    assert.equal(isPrime(9), false);
});

test("Seventeen is prime", () => {
    assert.equal(isPrime(17), true);
});

test("Forty-nine is not prime", () => {
    assert.equal(isPrime(49), false);
});

test("Ninety-seven is prime", () => {
    assert.equal(isPrime(97), true);
});

test("Decimal numbers are not prime", () => {
    assert.equal(isPrime(2.5), false);
});

test("A large prime number is correctly identified", () => {
    assert.equal(isPrime(104729), true);
});


// generatePrimes tests

test("Generate the first prime number", () => {
    const expected = [2];
    const actual = generatePrimes(1);

    assert.deepEqual(actual, expected);
});

test("Generate the first three prime numbers", () => {
    const expected = [2, 3, 5];
    const actual = generatePrimes(3);

    assert.deepEqual(actual, expected);
});

test("Generate the first five prime numbers", () => {
    const expected = [2, 3, 5, 7, 11];
    const actual = generatePrimes(5);

    assert.deepEqual(actual, expected);
});

test("Generate the first ten prime numbers", () => {
    const expected = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
    const actual = generatePrimes(10);

    assert.deepEqual(actual, expected);
});

test("Generate the correct number of primes", () => {
    const primeNumbers = generatePrimes(100);

    assert.equal(primeNumbers.length, 100);
});

test("The 100th prime number is 541", () => {
    const primeNumbers = generatePrimes(100);

    assert.equal(primeNumbers[99], 541);
});

test("The 1000th prime number is 7919", () => {
    const primeNumbers = generatePrimes(1000);

    assert.equal(primeNumbers[999], 7919);
});

test("Generated prime numbers are in ascending order", () => {
    const primeNumbers = generatePrimes(100);

    for (let i = 1; i < primeNumbers.length; i++) {
        assert.ok(primeNumbers[i] > primeNumbers[i - 1]);
    }
});

test("All generated numbers are prime", () => {
    const primeNumbers = generatePrimes(100);

    for (const primeNumber of primeNumbers) {
        assert.equal(isPrime(primeNumber), true);
    }
});