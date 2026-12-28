const test = require("node:test");
const assert = require("node:assert/strict");
const { isValidEmail } = require("./validator");

test("accepts valid email", () => {
  assert.equal(isValidEmail("folorunsoaugt648@futminna.edu.ng"), true);
});

test("rejects invalid email", () => {
  assert.equal(isValidEmail("invalid-email"), false);
});
