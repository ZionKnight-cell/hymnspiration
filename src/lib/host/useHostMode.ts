"use client";

import { useSyncExternalStore } from "react";
import { HOST_QUERY_PARAM } from "@/lib/host/constants";

const HOST_MODE_STORAGE_KEY = "hymnspiration:host-mode";

function hasHostQueryParam(): boolean {
  return new URLSearchParams(window.location.search).get(HOST_QUERY_PARAM) === "1";
}

function getSnapshot(): boolean {
  return hasHostQueryParam() || window.sessionStorage.getItem(HOST_MODE_STORAGE_KEY) === "1";
}

function getServerSnapshot(): boolean {
  return false;
}

/**
 * Remember the flag for the tab so it survives navigation between tabs, where
 * the query string is dropped. Runs after mount, when storage is available.
 */
function subscribe(): () => void {
  if (hasHostQueryParam()) {
    window.sessionStorage.setItem(HOST_MODE_STORAGE_KEY, "1");
  }
  return () => {};
}

/**
 * Whether host controls should be rendered.
 *
 * Read from `?host=1`, then remembered for the browser tab. This is
 * presentation only — see `lib/host/constants.ts` for where authorization
 * actually happens. Always `false` during server rendering and hydration so the
 * markup stays consistent.
 */
export function useHostMode(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
