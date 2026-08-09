"use client";

import { useHostMode } from "@/lib/host/useHostMode";

/**
 * Small persistent marker so the host can tell at a glance that host controls
 * are being rendered on this device.
 */
export function HostModeBadge() {
  const isHost = useHostMode();
  if (!isHost) return null;

  return (
    <p className="sticky top-0 z-30 bg-accent px-4 py-1 text-center text-xs font-semibold tracking-wide text-accent-ink">
      Host mode
    </p>
  );
}
