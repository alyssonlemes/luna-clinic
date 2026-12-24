import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const derive = promisify(scrypt);
const KEY_LENGTH = 64;

/** @param {string} password @returns {Promise<string>} */
export async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const key = /** @type {Buffer} */ (await derive(password, salt, KEY_LENGTH));
  return `${salt}:${key.toString("hex")}`;
}

/** @param {string} password @param {string} stored @returns {Promise<boolean>} */
export async function verifyPassword(password, stored) {
  const [salt, hash] = stored.split(":");
  const expected = Buffer.from(hash, "hex");
  const key = /** @type {Buffer} */ (await derive(password, salt, KEY_LENGTH));
  return expected.length === key.length && timingSafeEqual(expected, key);
}
