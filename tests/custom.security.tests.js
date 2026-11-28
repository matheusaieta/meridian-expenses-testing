import test from "node:test";
import assert from "node:assert/strict";

const BASE = "http://127.0.0.1:3000";

test("CWE-862: blocks unauthenticated access", async () => {
  const res = await fetch(`${BASE}/api/expenses`);
  assert.ok([401, 403].includes(res.status));
});

test("CWE-639: blocks access to another user's record", async () => {
  const res = await fetch(`${BASE}/api/expenses/999`);
  assert.ok([401, 403, 404].includes(res.status));
});
