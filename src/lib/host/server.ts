import "server-only";
import { timingSafeEqual } from "node:crypto";
import { HOST_PASSCODE_HEADER } from "@/lib/host/constants";

function safeEquals(a: string, b: string): boolean {
  const left = Buffer.from(a, "utf8");
  const right = Buffer.from(b, "utf8");
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export type HostAuthResult =
  | { ok: true }
  | { ok: false; status: 401 | 500; message: string };

/**
 * Authorize a host mutation.
 *
 * The passcode lives only in `HOST_PASSCODE` on the server, so a participant
 * cannot gain write access by editing the URL or calling Supabase directly.
 */
export function authorizeHostRequest(request: Request): HostAuthResult {
  const expected = process.env.HOST_PASSCODE;
  if (!expected) {
    return {
      ok: false,
      status: 500,
      message: "HOST_PASSCODE is not configured on the server.",
    };
  }

  const provided = request.headers.get(HOST_PASSCODE_HEADER);
  if (!provided || !safeEquals(provided, expected)) {
    return { ok: false, status: 401, message: "Invalid host passcode." };
  }

  return { ok: true };
}
