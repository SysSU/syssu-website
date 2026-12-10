import { PROJECTS, type ProjectItem } from '@data/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
}

interface ProjectsSectionProps {
  projects?: readonly ProjectItem[];
}

function ProjectCard({ project }: ProjectCardProps) {
  const isFullWidth = project.fullWidthOnDesktop === true;

  return (
    <article
      className={`bg-surface-container border border-outline-variant p-lg flex flex-col justify-between gap-lg transition-colors duration-state-change ease-state-change hover:border-accent ${
        isFullWidth ? 'lg:col-span-2' : ''
      }`}
    >
      <div className="flex flex-col gap-md">
        <div className="pb-sm border-b border-outline-variant flex items-center justify-between gap-sm">
          <span className="font-label text-label-sm uppercase text-accent">
            {project.indexLabel}
          </span>
          <span className="font-label text-label-sm uppercase text-on-surface-variant tabular-nums shrink-0">
            {project.repoLabel}
          </span>
        </div>

        <div className="flex flex-col gap-xs">
          <h3 className="font-title text-title-md text-on-surface">
            {project.title}
          </h3>
          <p
            className={`font-body text-body-md text-on-surface-variant text-pretty ${
              isFullWidth ? 'max-w-prose' : ''
            }`}
          >
            {project.summary}
          </p>
        </div>

        <ul className="flex flex-col gap-xs font-body text-body-md text-on-surface-variant">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{`— ${highlight}`}</li>
          ))}
        </ul>

        {project.attribution !== undefined && (
          <span className="font-label text-label-sm uppercase text-on-surface-variant">
            {project.attribution}
          </span>
        )}
      </div>

      <div
        className={`pt-md border-t border-outline-variant flex flex-col gap-md ${
          isFullWidth ? 'sm:flex-row sm:items-center sm:justify-between' : ''
        }`}
      >
        <div className="flex flex-wrap gap-xs">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-sm py-xs bg-surface-container-high border border-outline-variant font-label text-label-sm uppercase text-on-surface"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-end shrink-0">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-xs font-label text-label-lg uppercase text-on-surface hover:text-accent transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span>View Repository</span>
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              arrow_outward
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection({
  projects = PROJECTS,
}: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="scroll-mt-20 w-full border-b border-outline-variant bg-surface-container-lowest"
    >
      <div className="max-w-[1200px] mx-auto px-page-margin-mobile lg:px-page-margin py-xl lg:py-2xl flex flex-col gap-lg lg:gap-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xs lg:gap-md items-end">
          <div className="lg:col-span-1">
            <span className="font-label text-label-lg text-accent tabular-nums">
              02
            </span>
          </div>
          <div className="lg:col-span-3">
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              SELECTED PROJECTS
            </span>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-sm">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Selected Projects
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">
              Public tools and frameworks exploring reusable test automation,
              performance testing, and practical AI-assisted engineering.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
          {projects.map((project) => (
            <ProjectCard key={project.repoLabel} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
