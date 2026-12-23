import { FileText, GraduationCap, Mail, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { BrushPortrait } from "@/components/BrushPortrait";
import { FlowCard } from "@/components/FlowCard";
import { Hero } from "@/components/Hero";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Reveal } from "@/components/Reveal";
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
  const { about } = site.photos;
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="wrap grid scroll-mt-20 items-center gap-10 md:grid-cols-2 md:gap-16"
    >
      <Reveal>
        <Image
          src={about.src}
          width={about.width}
          height={about.height}
          alt={`${site.shortName} in a black blazer, in black and white`}
          className="w-full"
        />
      </Reveal>
      <Reveal>
        <h2 id="about-heading" className={displayHeading}>
          About <Red>me</Red>
        </h2>
        <div className="mt-6 flex flex-col gap-4 text-md text-snow">
          {bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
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
        <h2 id="skills-heading" className={displayHeading}>
          <span className="-mb-[0.1em] block font-script text-[0.42em] leading-none text-blood normal-case">
            personal{" "}
          </span>
          Skills
        </h2>
      </Reveal>
      <div className="mt-8 grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <Reveal className="flex flex-col gap-4 text-md text-snow">
          {skillsText.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>
        <Reveal>
          <BrushPortrait
            photo={site.photos.skills}
            alt={`${site.shortName} smiling, against a red disc`}
            className="mx-auto max-w-lg"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Education() {
  const { education: photo } = site.photos;
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="wrap grid scroll-mt-20 items-center gap-10 md:grid-cols-2 md:gap-16"
    >
      <div className="relative">
        <Reveal className="flex justify-center">
          <Image
            src={photo.src}
            width={photo.width}
            height={photo.height}
            alt={`${site.shortName} in a black blazer`}
            className="photo-fade w-full"
          />
        </Reveal>
        {/* The title crosses the figure's dark clothing, never her face. */}
        <Reveal className="absolute inset-x-0 bottom-[9%] text-center md:text-left">
          <h2 id="education-heading" className={displayHeading}>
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
            <p>
              {item.degree} at {item.school}, <span className="tnum">{item.dates}</span>.
            </p>
            {item.details.map((detail) => (
              <p key={detail}>{detail}</p>
            ))}
          </div>
        ))}
        {coursework.length > 0 && <p>Relevant coursework: {coursework.join(", ")}.</p>}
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
      <Reveal className="mx-auto w-full max-w-lg md:mx-0">
        <div className="relative aspect-[5/6]">
          <svg
            aria-hidden="true"
            viewBox="0 0 100 120"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
            fill="none"
            stroke="var(--snow)"
          >
            <path d="M1 0V77H33V119H92" vectorEffect="non-scaling-stroke" strokeWidth="1.5" />
          </svg>
          <Image
            src="/art/embedded.svg"
            width={336}
            height={410}
            alt=""
            className="absolute top-0 left-[7%] h-[60%] w-[56%] object-cover"
          />
          <Image
            src="/art/hackathon.svg"
            width={336}
            height={410}
            alt=""
            className="absolute right-0 bottom-[4%] h-[60%] w-[56%] object-cover"
          />
        </div>
      </Reveal>
      <Reveal>
        <h2
          id="experience-heading"
          className="font-block text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.02] font-bold text-snow uppercase"
        >
          Work <span className="block text-blood">Experience</span>
        </h2>
        <div className="mt-6 flex flex-col gap-8 text-md text-snow">
          {experience.map((item) => (
            <div key={`${item.role}-${item.org}`}>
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
        <h2 id="recent-heading" className={capsHeading}>
          Recent <Red>project</Red>
        </h2>
        <div className="mt-6 flex flex-col gap-4 text-md text-snow">
          <h3 className="font-semibold uppercase">{project.title}</h3>
          <p>{project.problem}</p>
          <h3 className="font-semibold uppercase">Approach</h3>
          <p>{project.approach.join(" ")}</p>
        </div>
      </Reveal>
      <Reveal>
        <h2 className={capsHeading}>
          System <Red>design</Red>
        </h2>
        <div className="mt-6">
          <FlowCard stages={project.architecture} />
        </div>
      </Reveal>
    </section>
  );
}

function Toolkit() {
  const tiles = skillGroups.flatMap((group) =>
    group.items.map((name) => ({ name, group: group.group }))
  );
  return (
    <section aria-labelledby="toolkit-heading">
      <Reveal className="wrap text-center">
        <h2 id="toolkit-heading" className={capsHeading}>
          Tools and <Red>skills</Red>
        </h2>
        <p className="mt-3 font-caps text-sm text-snow sm:text-md">
          The languages, tools, and habits I work with
        </p>
      </Reveal>
      <div className="mt-10 rounded-[2.5rem] bg-linear-to-b from-[#e4e4e4] to-snow py-10 sm:rounded-[4rem] sm:py-14">
        <ul className="wrap grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
          {tiles.map((tile) => (
            <li
              key={tile.name}
              className="flex min-h-32 flex-col justify-between gap-6 rounded-lg bg-night p-3 sm:min-h-36 sm:p-4 xl:p-6"
            >
              <span className="text-xs text-ember sm:text-sm">{tile.group}</span>
              <span className="font-display text-[clamp(0.95rem,4.9vw,1.25rem)] leading-none text-snow xl:text-[1.625rem]">
                {tile.name}
              </span>
            </li>
          ))}
        </ul>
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
              <li key={row.label} className="flex min-h-[44px] items-center gap-4 text-md text-snow sm:text-lg">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-snow"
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
        <Reveal className="mx-auto w-full max-w-lg text-center">
          <BrushPortrait
            photo={site.photos.contact}
            alt={`${site.shortName} smiling, in black and white`}
          />
          <p className="mx-auto mt-2 max-w-sm text-md text-balance text-snow">{site.lookingFor}</p>
        </Reveal>
      </div>
    </section>
  );
}
