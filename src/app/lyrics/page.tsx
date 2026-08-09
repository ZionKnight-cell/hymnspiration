import { ContentPendingNotice } from "@/components/ContentPendingNotice";
import { PageShell } from "@/components/PageShell";
import { HYMNS, hymnDisplayTitle, isHymnPending } from "@/content/hymns";

export const metadata = { title: "Lyrics · Hymnspiration 2.0" };

export default function LyricsPage() {
  return (
    <PageShell title="Lyrics" subtitle="Tap a hymn to open it.">
      <div className="flex flex-col gap-2">
        {HYMNS.map((hymn, index) => {
          const pending = isHymnPending(hymn);
          return (
            <details
              key={hymn.id}
              className="group rounded-xl border border-line bg-surface open:bg-surface-raised"
            >
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3">
                <span className="min-w-0">
                  <span className="block font-medium">{hymnDisplayTitle(hymn, index)}</span>
                  {hymn.author || hymn.mhbNumber !== null ? (
                    <span className="mt-0.5 block text-sm text-ink-muted">
                      {[hymn.author, hymn.mhbNumber !== null ? `MHB ${hymn.mhbNumber}` : null]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  ) : null}
                </span>
                <span aria-hidden="true" className="text-ink-muted group-open:rotate-180">
                  ▾
                </span>
              </summary>

              <div className="border-t border-line px-4 py-3">
                {pending ? (
                  <ContentPendingNotice what="hymn lyrics" file="src/content/hymns.ts" />
                ) : (
                  <div className="flex flex-col gap-4">
                    {hymn.verses.map((verse) => (
                      <div key={verse.label}>
                        <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                          {verse.label}
                        </p>
                        <p className="mt-1 text-[1.05rem] leading-7 whitespace-pre-line">
                          {verse.lines.join("\n")}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </details>
          );
        })}
      </div>
    </PageShell>
  );
}
