import { ArrowRight } from "lucide-react";
import { Fragment } from "react";

/* White card showing a project's stages in order. Stages run left to
   right, and top to bottom below 80rem, so labels never shrink. */
export function FlowCard({ stages }: { stages: string[][] }) {
  return (
    <ol className="flex flex-col gap-3 rounded-lg bg-snow p-6 sm:p-8 xl:flex-row xl:items-stretch">
      {stages.map((boxes, index) => (
        <Fragment key={boxes.join()}>
          {index > 0 && (
            <li aria-hidden="true" className="flex items-center justify-center text-crimson">
              <ArrowRight size={24} strokeWidth={2.5} className="rotate-90 xl:rotate-0" />
            </li>
          )}
          <li className="flex flex-1 flex-col gap-3 text-center text-sm leading-snug font-semibold">
            {boxes.map((label, row) => (
              <span
                key={label}
                className={`flex min-h-16 flex-1 items-center justify-center rounded-lg px-3 py-4 xl:min-h-32 ${
                  row === 0 ? "bg-crimson text-snow" : "bg-night text-snow"
                }`}
              >
                {label}
              </span>
            ))}
          </li>
        </Fragment>
      ))}
    </ol>
  );
}
