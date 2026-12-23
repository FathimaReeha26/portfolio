import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  id: string;
  title: string;
  /* Last word of the title, set in red. */
  accent?: string;
  /* Brush-script word laid over the top-left of the title. It is part
     of the heading, so "about" + "Education" reads "about Education". */
  script?: string;
  description?: string;
  align?: "left" | "center";
}

/* Section header: tall, thin capitals with one red moment, either an
   accent word or a brush-script word overlapping the title. */
export function SectionHeading({
  id,
  title,
  accent,
  script,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <Reveal className={`mb-8 sm:mb-10 ${align === "center" ? "text-center" : ""}`}>
      <h2 data-chars=""
        id={id}
        className="relative inline-block font-display text-[clamp(2.5rem,6vw,4.75rem)] leading-none text-snow uppercase"
      >
        {script && (
          <span className="relative z-10 -mb-[0.22em] -ml-[0.4em] block text-left font-script text-[0.55em] leading-none text-ember normal-case">
            {script}{" "}
          </span>
        )}
        {title}
        {accent && <span className="text-ember"> {accent}</span>}
      </h2>
      {description && <p className="mt-4 max-w-2xl text-md text-snow">{description}</p>}
    </Reveal>
  );
}
