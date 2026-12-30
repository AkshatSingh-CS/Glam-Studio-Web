import assert from "node:assert/strict";
import test from "node:test";
import { kolkataDate } from "../src/event-date.ts";

test("the earliest event date advances at midnight in India", () => {
  assert.equal(kolkataDate(new Date("2030-12-31T18:29:59Z")), "2030-12-31");
  assert.equal(kolkataDate(new Date("2030-12-31T18:30:00Z")), "2031-01-01");
});
