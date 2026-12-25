import { test } from "node:test";
import assert from "node:assert/strict";
import { POST } from "../src/app/api/contact/route.ts";

const valid = { name: "Test User", email: "user@example.org", subject: "Enquiry", message: "This is a test message." };
const call = async (changes: object = {}, address = "test", headers: Record<string, string> = {}, raw?: string) => {
  const response = await POST(
    new Request("https://site.example/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json", host: "site.example", "x-vercel-forwarded-for": address, ...headers },
      body: raw ?? JSON.stringify({ ...valid, ...changes }),
    }),
  );
  return { code: response.status, data: await response.json() };
};

test("rejects invalid submissions", async () => {
  for (const change of [{ website: "spam" }, { email: "bad" }, { subject: "hello\nheader" }, { message: "short" }, { name: null }])
    assert.equal((await call(change)).code, 400);
  assert.equal((await call({}, "test", {}, "not json")).code, 400);
  assert.equal((await call({}, "test", {}, "null")).code, 400);
  assert.equal((await call({}, "test", { "content-type": "text/plain" })).code, 415);
  assert.equal((await call({ message: "x".repeat(17000) })).code, 413);
});

test("only accepts its own origin", async () => {
  assert.equal((await call({}, "origin", { origin: "https://elsewhere.example" })).code, 403);
  assert.equal((await call({}, "origin", { origin: "https://site.example" })).code, 200);
});

test("returns only permitted fields and does not report delivery", async () => {
  const result = await call({ _next: "untrusted", _subject: "untrusted", _cc: "untrusted" }, "fields");
  assert.equal(result.code, 200);
  assert.deepEqual(result.data, {
    validated: true,
    fields: { name: valid.name, email: valid.email, _replyto: valid.email, _subject: "A new portfolio enquiry: Enquiry", _template: "table", message: valid.message },
  });
});

test("throttles the fourth message within a minute", async () => {
  for (let i = 0; i < 3; i++) assert.equal((await call({}, "throttle")).code, 200);
  assert.equal((await call({}, "throttle")).code, 429);
});
