import { PageShell } from "@/components/PageShell";
import { AGENDA_STEPS, FIRST_AGENDA_STEP } from "@/content/agenda";

export const metadata = { title: "Agenda · Hymnspiration 2.0" };

/**
 * Until the shared event state is wired up, the first step is shown as current.
 * The index will come from `event_state.agenda_step` over Supabase Realtime.
 */
const currentStep = FIRST_AGENDA_STEP;

export default function AgendaPage() {
  return (
    <PageShell title="Agenda" subtitle="Tonight's order of service.">
      <ol className="flex flex-col gap-2">
        {AGENDA_STEPS.map((step, index) => {
          const isCurrent = index === currentStep;
          const isDone = index < currentStep;
          return (
            <li
              key={step.id}
              aria-current={isCurrent ? "step" : undefined}
              className={`flex gap-3 rounded-xl border p-3 ${
                isCurrent
                  ? "border-accent bg-surface-raised"
                  : "border-line bg-surface"
              }`}
            >
              <span
                aria-hidden="true"
                className={`flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                  isCurrent
                    ? "bg-accent text-accent-ink"
                    : "bg-surface-raised text-ink-muted"
                }`}
              >
                {index + 1}
              </span>
              <div className="min-w-0">
                <p className={`font-medium ${isDone ? "text-ink-muted" : ""}`}>
                  {step.title}
                  {isCurrent ? <span className="sr-only"> (current step)</span> : null}
                </p>
                <p className="mt-0.5 text-sm text-ink-muted">{step.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </PageShell>
  );
}
