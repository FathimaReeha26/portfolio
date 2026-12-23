import { FileText, GraduationCap, Mail, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { Art } from "@/components/Art";
import { BrushPortrait } from "@/components/BrushPortrait";
import { FlowCard } from "@/components/FlowCard";
import { Hero } from "@/components/Hero";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Reveal } from "@/components/Reveal";
import { Ticker } from "@/components/Ticker";
import { ToolIcon } from "@/components/ToolIcon";
import { certificates } from "@/content/certificates";
import { coursework, education } from "@/content/education";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { publications } from "@/content/publications";
import { bio, site } from "@/content/site";
import { skillGroups, skillsText } from "@/content/skills";

export const metadata: Metadata = {
  title: `${site.name} — Portfolio`,
  description: site.tagline,
};

export default function Home() {
  return (
    <div className="flex flex-col gap-24 pb-20 sm:gap-32 sm:pb-24">
      <Hero />
      <Ticker />
      <About />
      <Skills />
      <Education />
      {certificates.length > 0 && <Certificates />}
      {experience.length > 0 && <Experience />}
      <RecentProject />
      <Toolkit />
      <Projects />
      {publications.length > 0 && <Research />}
      <Contact />
    </div>
  );
}

/* Tall thin capitals, the page's main heading style. */
const displayHeading =
  "font-display text-[clamp(3rem,7vw,5.5rem)] leading-[0.95] text-snow uppercase";
/* Roman capitals, used for the project headings. */
const capsHeading = "font-caps text-[clamp(1.75rem,3.6vw,2.75rem)] leading-tight text-snow uppercase";

function Red({ children }: { children: ReactNode }) {
  return <span className="text-blood">{children}</span>;
}

function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="wrap grid scroll-mt-20 items-center gap-10 md:grid-cols-2 md:gap-16"
    >
      <Reveal kind="wipe" className="fit-screen mx-auto w-full overflow-hidden [--ratio:0.873]">
        <Art
          name="avatar-about"
          width={440}
          height={504}
          alt={`Illustration of ${site.shortName} at her laptop`}
          className="w-full"
        />
      </Reveal>
      <Reveal>
        <h2 id="about-heading"
          data-chars="" className={displayHeading}>
          About <Red>me</Red>
        </h2>
        <div className="mt-6 flex flex-col gap-4 text-md text-snow">
          {bio.map((paragraph) => (
            <p key={paragraph} data-lines="">{paragraph}</p>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="wrap scroll-mt-20">
      <Reveal className="text-center">
        <h2 id="skills-heading"
          data-chars="" className={displayHeading}>
          <span className="-mb-[0.1em] block font-script text-[0.42em] leading-none text-blood normal-case">
            personal{" "}
          </span>
          Skills
        </h2>
      </Reveal>
      <div className="mt-8 grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <Reveal className="flex flex-col gap-4 text-md text-snow">
          {skillsText.map((paragraph) => (
            <p key={paragraph} data-lines="">{paragraph}</p>
          ))}
        </Reveal>
        <Reveal kind="disc">
          <div className="mx-auto max-w-lg">
          <BrushPortrait>
            <Image
              src={site.photos.skills.src}
              width={site.photos.skills.width}
              height={site.photos.skills.height}
              alt={`${site.shortName} smiling, against a red disc`}
              className="h-[92%] w-auto max-w-none"
            />
          </BrushPortrait>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="wrap grid scroll-mt-20 items-center gap-10 md:grid-cols-2 md:gap-16"
    >
      <div className="relative">
        <Reveal kind="left" className="flex justify-center">
          <Art
            name="avatar-education"
            width={560}
            height={524}
            alt={`Illustration of ${site.shortName} in a graduation cap`}
            className="photo-fade fit-screen w-full [--ratio:1.069]"
          />
        </Reveal>
        {/* The title crosses the figure's dark clothing, never her face. */}
        <Reveal className="absolute inset-x-0 bottom-[9%] text-center md:text-left">
          <h2 id="education-heading"
          data-chars="" className={displayHeading}>
            <span className="-mb-[0.14em] block -skew-x-12 font-marker text-[0.46em] leading-none text-blood max-md:-ml-[4em] md:-ml-1">
              About{" "}
            </span>
            Education
          </h2>
        </Reveal>
      </div>
      <Reveal className="flex flex-col gap-6 text-md text-snow">
        {education.map((item) => (
          <div key={item.degree} className="flex flex-col gap-3">
            <p data-lines="">
              {item.degree} at {item.school}, <span className="tnum">{item.dates}</span>.
            </p>
            {item.details.map((detail) => (
              <p key={detail} data-lines="">{detail}</p>
            ))}
          </div>
        ))}
        {coursework.length > 0 && <p data-lines="">Relevant coursework: {coursework.join(", ")}.</p>}
      </Reveal>
    </section>
  );
}

function Certificates() {
  return (
    <section aria-labelledby="certificates-heading">
      <Reveal className="wrap text-center">
        <h2 id="certificates-heading" className={displayHeading}>
          <span className="block font-marker text-[0.46em] leading-none text-blood">These are </span>
          Certifications
        </h2>
      </Reveal>
      <div className="sheet mt-12 py-14">
        <ul className="wrap flex flex-wrap justify-center gap-12">
          {certificates.map((item) => (
            <li key={item.src} className="w-full max-w-sm">
              <Image src={item.src} width={item.width} height={item.height} alt={item.title} className="w-full" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="wrap grid scroll-mt-20 items-center gap-12 md:grid-cols-2 md:gap-16"
    >
      {/* Two stepped panels, one per entry, traced by a thin white line. */}
      <div className="mx-auto w-full max-w-lg md:mx-0">
      <div className="fit-screen relative mx-auto aspect-[5/6] w-full [--ratio:0.833]">
        <Reveal kind="draw" className="absolute inset-0">
          <svg
            aria-hidden="true"
            viewBox="0 0 100 120"
            preserveAspectRatio="none"
            className="h-full w-full"
            fill="none"
            stroke="var(--snow)"
          >
            <path d="M1 0V77H33V119H92" vectorEffect="non-scaling-stroke" strokeWidth="1.5" />
          </svg>
        </Reveal>
        <div data-float="26" className="absolute top-0 left-[7%] h-[60%] w-[56%]">
          <Reveal kind="wipe" className="h-full overflow-hidden">
            <Art name="embedded" width={336} height={410} className="h-full w-full object-cover" />
          </Reveal>
        </div>
        <div data-float="-14" className="absolute right-0 bottom-[4%] h-[60%] w-[56%]">
          <Reveal kind="wipe" delay={0.25} className="h-full overflow-hidden">
            <Art name="hackathon" width={336} height={410} className="h-full w-full object-cover" />
          </Reveal>
        </div>
      </div>
      </div>
      <Reveal>
        <h2
          id="experience-heading"
          data-chars=""
          className="font-block text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.02] font-bold text-snow uppercase"
        >
          Work <span className="block text-blood">Experience</span>
        </h2>
        <div className="mt-6 flex flex-col gap-8 text-md text-snow">
          {experience.map((item) => (
            <div key={`${item.role}-${item.org}`} data-item="">
              <h3 className="font-semibold uppercase">{item.role}</h3>
              <p className="tnum text-ember">
                {item.org}, {item.dates}
              </p>
              {item.bullets.map((bullet) => (
                <p key={bullet} className="mt-2">
                  {bullet}
                </p>
              ))}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function RecentProject() {
  const project = projects[0];
  return (
    <section
      id="projects"
      aria-labelledby="recent-heading"
      className="wrap grid scroll-mt-20 gap-14 md:grid-cols-2 md:gap-16"
    >
      <Reveal>
        <h2 id="recent-heading"
          data-chars="" className={capsHeading}>
          Recent <Red>project</Red>
        </h2>
        <div className="mt-6 flex flex-col gap-4 text-md text-snow">
          <h3 className="font-semibold uppercase">{project.title}</h3>
          <p data-lines="">{project.problem}</p>
          <h3 className="font-semibold uppercase">Approach</h3>
          <p data-lines="">{project.approach.join(" ")}</p>
        </div>
      </Reveal>
      <Reveal>
        <h2 data-chars="" className={capsHeading}>
          System <Red>design</Red>
        </h2>
        <div className="mt-6">
          <FlowCard stages={project.architecture} notes={project.architectureNotes} />
        </div>
      </Reveal>
    </section>
  );
}

/* One card per skill group: crimson, black, and white. */
const toolkitCards = [
  { card: "sheet text-snow lg:col-span-5", list: "grid-cols-2" },
  { card: "border border-line bg-panel text-snow lg:col-span-7", list: "grid-cols-2 sm:grid-cols-3" },
  { card: "bg-snow text-night lg:col-span-12", list: "sm:grid-cols-3" },
];

function Toolkit() {
  return (
    <section aria-labelledby="toolkit-heading" className="wrap">
      <Reveal className="text-center">
        <h2 id="toolkit-heading" data-chars="" className={capsHeading}>
          Tools and <Red>skills</Red>
        </h2>
        <p data-lines="" className="mt-3 font-caps text-sm text-balance text-snow sm:text-md">
          The languages, tools, and habits I work with
        </p>
      </Reveal>
      <div className="mt-10 grid gap-4 sm:gap-6 lg:grid-cols-12">
        {skillGroups.map((group, index) => {
          const style = toolkitCards[index % toolkitCards.length];
          const wide = index % toolkitCards.length === 2;
          return (
            <Reveal key={group.group} delay={index * 0.12} className={`rounded-[1.75rem] p-6 sm:p-8 ${style.card}`}>
              <h3 className="font-display text-2xl leading-none">{group.group}</h3>
              <ul className={`mt-8 grid gap-x-4 gap-y-8 ${style.list}`}>
                {group.items.map((name) => (
                  <li
                    key={name}
                    data-item=""
                    className={`tool-item flex gap-4 ${wide ? "items-center sm:flex-col sm:items-start lg:flex-row lg:items-center" : "flex-col"}`}
                  >
                    <ToolIcon
                      name={name}
                      className={`tool-icon h-12 w-12 shrink-0 sm:h-14 sm:w-14 ${wide ? "text-crimson" : ""}`}
                    />
                    <span className="text-md leading-snug font-semibold">{name}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section aria-labelledby="projects-heading">
      <Reveal className="wrap text-center">
        <h2
          id="projects-heading"
          data-chars=""
          className="-skew-x-6 font-marker text-[clamp(1.75rem,3.6vw,2.75rem)] leading-tight text-snow uppercase"
        >
          <Red>Project</Red> work
        </h2>
      </Reveal>
      <div className="sheet mt-10 py-14 sm:py-20">
        <div className="wrap">
          <ProjectGrid />
        </div>
      </div>
    </section>
  );
}

function Research() {
  return (
    <section aria-labelledby="research" className="wrap">
      <h2 id="research" className={capsHeading}>
        Research and <Red>publications</Red>
      </h2>
      <ul className="mt-6 flex flex-col gap-6">
        {publications.map((publication) => (
          <li key={publication.citation} className="flex flex-col gap-2 text-md text-snow">
            <p>{publication.citation}</p>
            <p className="tnum text-sm text-ember">
              {publication.kind}, {publication.venue}
            </p>
            <a
              href={publication.href}
              className="inline-flex min-h-[44px] items-center self-start underline underline-offset-4"
            >
              Read {publication.kind.toLowerCase()}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact() {
  const rows: { icon: ReactNode; label: string; href?: string }[] = [
    { icon: <Mail size={18} />, label: site.email, href: `mailto:${site.email}` },
    { icon: <FileText size={18} />, label: "Curriculum vitae", href: "/cv" },
    ...site.socials.map((social) => ({
      icon: <span className="text-sm font-semibold">{social.label.charAt(0)}</span>,
      label: social.label,
      href: social.href,
    })),
    { icon: <GraduationCap size={18} />, label: site.school },
    { icon: <MapPin size={18} />, label: site.location },
  ];
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-20">
      <div aria-hidden="true" className="hairline" />
      <div className="wrap grid items-center gap-14 pt-16 sm:pt-20 md:grid-cols-2 md:gap-16">
        <Reveal>
          <h2 id="contact-heading" className="sr-only">
            Contact
          </h2>
          <ul className="flex flex-col gap-3">
            {rows.map((row) => (
              <li key={row.label} data-item="" className="contact-row flex min-h-[44px] items-center gap-4 text-md text-snow sm:text-lg">
                <span
                  aria-hidden="true"
                  className="contact-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-snow"
                >
                  {row.icon}
                </span>
                {row.href ? (
                  <a
                    href={row.href}
                    className="inline-flex min-h-[44px] items-center break-all underline underline-offset-4 transition-colors duration-200 hover:text-ember"
                  >
                    {row.label}
                  </a>
                ) : (
                  <span>{row.label}</span>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal kind="disc" className="mx-auto w-full max-w-lg text-center">
          <BrushPortrait>
            <Art
              name="avatar-contact"
              width={440}
              height={480}
              alt={`Illustration of ${site.shortName} waving hello`}
              className="h-[88%] w-auto max-w-none"
            />
          </BrushPortrait>
          <p data-lines="" className="mx-auto mt-2 max-w-sm text-md text-balance text-snow">{site.lookingFor}</p>
        </Reveal>
      </div>
    </section>
  );
}
