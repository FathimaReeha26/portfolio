import Link from "next/link";
import type { Project } from "@/content/projects";
import { Art } from "./Art";
import { Tilt } from "./Tilt";

/* Tall rounded tile, artwork above the text, with the "View project" link centred beneath it.
   The link stretches over the tile, so the whole card is clickable. */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <Tilt className="group relative flex h-full flex-col items-center gap-3">
      <div data-tilt className="tilt-light relative flex w-full flex-1 flex-col overflow-hidden rounded-[1.75rem] bg-night transition-colors duration-200 group-hover:bg-panel">
        <div className="aspect-[5/4] w-full overflow-hidden">
          <Art
            name={project.art}
            width={400}
            height={320}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 motion-reduce:transform-none"
          />
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6">
          <p className="text-sm font-semibold text-ember">{project.areas.join(", ")}</p>
          <h3 className="font-caps text-lg leading-snug text-balance text-snow uppercase">{project.title}</h3>
          <p className="text-sm leading-relaxed text-snow/85">{project.summary}</p>
        </div>
      </div>
      <Link
        href={`/projects/${project.slug}`}
        className="stretched-link inline-flex min-h-[44px] items-center font-caps text-md text-snow underline underline-offset-4 after:absolute after:inset-0 after:z-10 after:rounded-[1.75rem]"
      >
        View project<span className="sr-only">: {project.title}</span>
      </Link>
    </Tilt>
  );
}
