import { createHash } from "node:crypto";
// Account password is derived server-side so the short admin passcode is never the account password itself.
export function derivedAdminPassword(passcode: string, salt: string) {
  return "Nr!" + createHash("sha256").update(`${passcode}:${salt}`).digest("hex");
}
