import { ContentPendingNotice } from "@/components/ContentPendingNotice";
import { PageShell } from "@/components/PageShell";
import { SCRAMBLE_HYMNS, scrambleDisplayTitle } from "@/content/scramble";

export const metadata = { title: "Hymn Scramble · Hymnspiration 2.0" };

export default function ScramblePage() {
  return (
    <PageShell title="Hymn Scramble" subtitle="Put the verses back in order on your own phone.">
      <div className="flex flex-col gap-4">
        <ContentPendingNotice
          what="the two hymns' verse cards and correct orders"
          file="src/content/scramble.ts"
        />

        <ul className="flex flex-col gap-2">
          {SCRAMBLE_HYMNS.map((hymn, index) => (
            <li
              key={hymn.id}
              className="rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-muted"
            >
              {scrambleDisplayTitle(hymn, index)}
            </li>
          ))}
        </ul>

        <p className="text-sm text-ink-muted">
          Ordering stays on this device — nothing is sent to the server.
        </p>
      </div>
    </PageShell>
  );
}
