import { projects } from "@/content/projects";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";

export function ProjectGrid() {
  return (
    <ul className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {projects.map((project, index) => (
        <li key={project.slug}>
          <Reveal className="h-full" delay={(index % 4) * 0.12}>
            <ProjectCard project={project} />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
