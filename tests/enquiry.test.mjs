import test from "node:test";
import assert from "node:assert/strict";
import { phonePattern } from "../src/enquiry.ts";

// HTML's pattern attribute uses v-mode and implicitly matches the full value.
const pattern = new RegExp(`^(?:${phonePattern})$`, "v");

test("accepts 7–15 digits with an optional leading + and spaces", () => {
  for (const value of ["1234567", "+91 98765 43210", "9876543210", "+123456789012345"]) {
    assert.ok(pattern.test(value), value);
  }
});

test("rejects malformed input even when it has enough digits", () => {
  for (const value of ["123456", "1234567890123456", "123+456789", "+91+9876543210",
    "++1234567", "123  4567", "1234567 ", " 1234567", "1234x567", ""]) {
    assert.ok(!pattern.test(value), value);
  }
});
