interface ContentPendingNoticeProps {
  /** What is still to be supplied, e.g. "hymn lyrics". */
  what: string;
  /** Where the content goes once supplied. */
  file: string;
}

/**
 * Empty state for the datasets that are supplied separately. Rendering this
 * rather than placeholder prose keeps it obvious that nothing was invented.
 */
export function ContentPendingNotice({ what, file }: ContentPendingNoticeProps) {
  return (
    <div className="rounded-xl border border-dashed border-line bg-surface p-4">
      <p className="text-sm font-medium">Awaiting {what}</p>
      <p className="mt-1 text-sm text-ink-muted">
        The structure is in place. Add the real content to{" "}
        <code className="rounded bg-surface-raised px-1 py-0.5 text-xs">{file}</code> and it appears
        here.
      </p>
    </div>
  );
}
