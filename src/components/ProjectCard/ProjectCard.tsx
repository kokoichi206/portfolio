import type { Project } from "../../types/data";

interface ProjectCardProps {
  project: Project;
}

export const ProjectArrow = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
    className="shrink-0"
  >
    <path d="M5 19L19 5" />
    <path d="M5 5h14v14" />
  </svg>
);

export const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <a
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      className="project-link block p-6"
    >
      <h3 className="mb-3 text-lg font-semibold">
        {project.name}
        <ProjectArrow />
      </h3>
      <p className="mb-4 text-sm text-neutral-400 leading-relaxed">{project.description}</p>
      <div className="flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span key={t} className="rounded-md bg-neutral-800 px-2 py-0.5 text-xs text-neutral-400">
            {t}
          </span>
        ))}
      </div>
    </a>
  );
};
