import test from "node:test";
import assert from "node:assert/strict";

import { add } from "./math.mjs";

test("add(2, 3) is 5", () => {
  assert.equal(add(2, 3), 5);
});

test("add(-4, 1) is -3", () => {
  assert.equal(add(-4, 1), -3);
});
