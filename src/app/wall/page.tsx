import { PageShell } from "@/components/PageShell";

export const metadata = { title: "Hymn Wall · Hymnspiration 2.0" };

export default function WallPage() {
  return (
    <PageShell title="Hymn Wall" subtitle="A hymn that means something to you, and why.">
      <div className="rounded-xl border border-dashed border-line bg-surface p-4">
        <p className="text-sm font-medium">Nothing on the wall yet</p>
        <p className="mt-1 text-sm text-ink-muted">
          The submission form and the live feed arrive with the Hymn Wall phase. Entries will be
          stored in the <code className="rounded bg-surface-raised px-1 py-0.5 text-xs">wall_entries</code>{" "}
          table, newest first.
        </p>
      </div>
    </PageShell>
  );
}
