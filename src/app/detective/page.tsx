import { ContentPendingNotice } from "@/components/ContentPendingNotice";
import { PageShell } from "@/components/PageShell";
import { DETECTIVE_ROUNDS } from "@/content/detective";

export const metadata = { title: "Hymn Detective · Hymnspiration 2.0" };

export default function DetectivePage() {
  return (
    <PageShell title="Hymn Detective" subtitle="Six rounds. Guess the hymn.">
      <div className="flex flex-col gap-4">
        <ContentPendingNotice what="the six rounds' clues, hints and answers" file="src/content/detective.ts" />

        <ol className="flex flex-col gap-2">
          {DETECTIVE_ROUNDS.map((round) => (
            <li
              key={round.id}
              className="rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-muted"
            >
              Round {round.roundNumber}
            </li>
          ))}
        </ol>

        <p className="text-sm text-ink-muted">
          The active round, hint and answer reveals, and the two-team scoreboard arrive with the
          realtime phase.
        </p>
      </div>
    </PageShell>
  );
}
