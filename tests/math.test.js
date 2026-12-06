const test = require("node:test");
const assert = require("node:assert/strict");
const { multiply } = require("../src/math");

test("multiplies two numbers", () => {
  assert.equal(multiply(3, 4), 12);
});

test("multiplies by zero", () => {
  assert.equal(multiply(5, 0), 0);
});

test("rejects invalid arguments", () => {
  assert.throws(() => multiply("3", 4), TypeError);
});
