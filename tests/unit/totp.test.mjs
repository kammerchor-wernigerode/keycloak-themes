import { test } from "node:test";
import assert from "node:assert/strict";
import { totp } from "../e2e/totp.ts";

test("matches the RFC 6238 SHA-1 test vector truncated to six digits", () => {
    assert.equal(totp("12345678901234567890", 59_000), "287082");
});
