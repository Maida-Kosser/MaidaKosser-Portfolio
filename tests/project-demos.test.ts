import { test } from "node:test";
import assert from "node:assert/strict";
import { receiptTotal, inspectDemoUrl } from "../src/content/demo-utils.ts";

test("sample receipt totals update from integer quantities", () => {
  assert.equal(receiptTotal([1,1,0]), 300);
  assert.equal(receiptTotal([2,1,1]), 930);
  assert.equal(receiptTotal([0,0,0]), 0);
});

test("URL demo validates syntax but does not claim a URL is safe", () => {
  assert.equal(inspectDemoUrl("invalid").valid, false);
  assert.equal(inspectDemoUrl("javascript:alert(1)").valid, false);
  const result=inspectDemoUrl("http://192.0.2.1");
  assert.equal(result.valid,true);
  assert.equal(result.observations.length,2);
  assert.match(result.detail,/not a phishing verdict/);
});
