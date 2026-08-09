/**
 * Host mode constants shared between client and server.
 *
 * `?host=1` is a UI affordance ONLY: it decides which controls are rendered and
 * carries no authority whatsoever. Every host mutation is performed by a route
 * handler under `/api/host/*`, which checks the passcode below against a
 * server-only environment variable before touching the database with the
 * service-role key. Anonymous clients cannot write shared state directly
 * because row level security forbids it.
 */

export const HOST_QUERY_PARAM = "host";

/** Header carrying the host passcode on requests to `/api/host/*`. */
export const HOST_PASSCODE_HEADER = "x-hymnspiration-host-passcode";

/** Key used to keep the passcode for the duration of one browser tab. */
export const HOST_PASSCODE_STORAGE_KEY = "hymnspiration:host-passcode";
