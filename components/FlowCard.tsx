import {
  Activity,
  BellRing,
  BrainCircuit,
  Circle,
  Filter,
  HeartPulse,
  Lightbulb,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  "Clinical data": HeartPulse,
  "Data cleaning": Filter,
  "Risk prediction": BrainCircuit,
  Explanations: Lightbulb,
  "Real-time alerts": BellRing,
  Monitoring: Activity,
};

/* A project's steps on one wire, top to bottom, with a signal running
   down it. Works at any width because every step is a row. */
export function FlowCard({ stages, notes = {} }: { stages: string[][]; notes?: Record<string, string> }) {
  const steps = stages.flat();
  return (
    <ol className="sheet-glow rounded-[1.75rem] border border-line p-5 sm:p-8 [@media(max-height:760px)]:md:py-5">
      {steps.map((label, index) => {
        const Icon = icons[label] ?? Circle;
        const delay = { animationDelay: `${index * 0.5}s` };
        return (
          <li
            key={label}
            data-item=""
            className="relative grid grid-cols-[3.5rem_1fr_auto] items-start gap-4 pb-6 last:pb-0 sm:gap-6 [@media(max-height:760px)]:md:pb-3"
          >
            {index < steps.length - 1 && (
              <span aria-hidden="true" className="absolute top-7 bottom-0 left-7 w-0.5 -translate-x-1/2 overflow-hidden bg-crimson">
                <span className="flow-signal absolute inset-0" style={delay} />
              </span>
            )}
            <span
              aria-hidden="true"
              className="relative flex h-14 w-14 items-center justify-center rounded-full bg-crimson text-snow"
            >
              <span className="flow-ring absolute inset-0 rounded-full border-2 border-ember" style={delay} />
              <Icon size={24} strokeWidth={1.75} />
            </span>
            <span className="flex min-h-14 flex-col justify-center">
              <span className="block text-md leading-snug font-semibold text-snow">{label}</span>
              {notes[label] && <span className="mt-1 block text-sm leading-snug text-snow/75">{notes[label]}</span>}
            </span>
            <span aria-hidden="true" className="hidden pt-4 font-display text-2xl leading-none text-snow/50 sm:block md:hidden lg:block">
              {index + 1}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
