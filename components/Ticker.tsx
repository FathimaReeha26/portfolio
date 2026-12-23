import { skillGroups } from "@/content/skills";
import { BladeText } from "./BladeText";

/* Crimson strip of her tools running across the page. Decorative: the
   same names are listed in the Tools and skills section. */
export function Ticker() {
  const words = skillGroups
    .flatMap((group) => group.items)
    .filter((name) => /^[A-Za-z ]+$/.test(name));
  return (
    <div aria-hidden="true" className="relative -my-6 overflow-hidden py-6">
      <div className="sheet -mx-4 -rotate-2 overflow-hidden py-5">
        <div className="ticker flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {words.map((word, index) => (
                <span key={word} className="flex items-center">
                  <BladeText text={word} className={`h-7 w-auto sm:h-10 ${index % 2 ? "text-snow/45" : "text-snow"}`} />
                  <span className="mx-6 h-2 w-2 rotate-45 bg-snow/70 sm:mx-10" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
