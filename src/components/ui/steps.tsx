import { cn } from "@/lib/cn";

type Step = { title: string; text?: string };

/**
 * Steps without timings ([Thomas]). Phone: vertical list with a line that fills on entry.
 * Desktop: one row; the line fills on scroll (scrub) and each node lights up as it cascades in.
 */
export function Steps({ steps, className }: { steps: Step[]; className?: string }) {
  return (
    <div data-scrub-root className={cn("p-steps", className)} style={{ ["--n" as string]: steps.length }}>
      <span aria-hidden className="p-steps-track p-steps-x">
        <span data-progress data-scrub data-axis="x" />
      </span>
      <span aria-hidden className="p-steps-track p-steps-y">
        <span data-progress data-axis="y" />
      </span>
      <ol className="p-steps-list" data-stagger>
        {steps.map((step, i) => (
          <li key={step.title} data-reveal className="p-steps-item">
            <span className="p-steps-node">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3>{step.title}</h3>
              {step.text && <p>{step.text}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
