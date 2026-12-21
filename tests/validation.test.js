import { validateInput } from "../src/validation.js";

import { test } from "node:test";
import assert from "node:assert/strict";

// Valid inputs

test("Accept the minimum valid input", () => {
    assert.equal(validateInput(1), true);
});

test("Accept a positive whole number", () => {
    assert.equal(validateInput(10), true);
});

test("Accept a large whole number", () => {
    assert.equal(validateInput(1000), true);
});

// Invalid inputs

test("Reject zero", () => {
    assert.equal(validateInput(0), false);
});

test("Reject negative numbers", () => {
    assert.equal(validateInput(-5), false);
});

test("Reject decimal numbers", () => {
    assert.equal(validateInput(2.5), false);
});

test("Reject Infinity", () => {
    assert.equal(validateInput(Infinity), false);
});

test("Reject NaN", () => {
    assert.equal(validateInput(NaN), false);
});

// Invalid data types

test("Reject numeric strings", () => {
    assert.equal(validateInput("10"), false);
});

test("Reject alphabetical strings", () => {
    assert.equal(validateInput("hello"), false);
});

test("Reject null", () => {
    assert.equal(validateInput(null), false);
});

test("Reject undefined", () => {
    assert.equal(validateInput(undefined), false);
});

test("Reject boolean values", () => {
    assert.equal(validateInput(true), false);
});