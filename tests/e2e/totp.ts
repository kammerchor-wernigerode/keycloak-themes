import { createHmac } from "node:crypto";

/** Computes the current RFC 6238 code (SHA-1, 6 digits, 30 s) for a raw secret. */
export function totp(secret: string, now = Date.now()): string {
    const counter = Buffer.alloc(8);
    counter.writeBigUInt64BE(BigInt(Math.floor(now / 30_000)));
    const digest = createHmac("sha1", secret).update(counter).digest();
    const offset = digest[digest.length - 1] & 0xf;
    const code = (digest.readUInt32BE(offset) & 0x7fffffff) % 1_000_000;
    return code.toString().padStart(6, "0");
}
