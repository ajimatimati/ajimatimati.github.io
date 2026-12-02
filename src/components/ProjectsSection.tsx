import { ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECTS, type FeaturedProject } from '../data/projects';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

function ProjectItem({ project }: { project: FeaturedProject }) {
  const { ref, isInView } = useInViewAnimation<HTMLElement>(0.1);
  const primaryHref = project.liveUrl ?? project.repoUrl;

  return (
    <article
      ref={ref}
      className={`w-full ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}
      style={{ animationDelay: '0.1s' }}
    >
      {/* Text Block Offset Left */}
      <div className="ml-8 sm:ml-20 md:ml-28 max-w-2xl mb-6">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="font-mondwest text-2xl md:text-3xl font-semibold text-[#051A24] tracking-tight">
            {project.name}
          </h3>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-[#051A24]/5 px-3 py-1 text-xs font-mono text-[#051A24] hover:bg-[#051A24] hover:text-white transition-colors"
            >
              Live <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-[#051A24]/15 px-3 py-1 text-xs font-mono text-[#273C46] hover:border-[#051A24] hover:text-[#051A24] transition-colors"
            >
              Source <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        <p className="mt-2 text-sm md:text-base text-[#051A24]/70 leading-relaxed">
          {project.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-[11px] text-[#273C46]/75 bg-[#051A24]/[0.03] px-2.5 py-0.5 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Full-Width Extracted Screenshot */}
      {primaryHref ? (
        <a
          href={primaryHref}
          target="_blank"
          rel="noopener noreferrer"
          className="group block overflow-hidden rounded-2xl shadow-lg border border-[#051A24]/8 bg-[#051A24]/[0.02]"
        >
          <img
            src={project.image}
            alt={project.alt}
            loading="lazy"
            className="w-full h-auto rounded-2xl object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
          />
        </a>
      ) : (
        <div className="overflow-hidden rounded-2xl shadow-lg border border-[#051A24]/8 bg-[#051A24]/[0.02]">
          <img
            src={project.image}
            alt={project.alt}
            loading="lazy"
            className="w-full h-auto rounded-2xl object-cover"
          />
        </div>
      )}
    </article>
  );
}

export function ProjectsSection() {
  return (
    <section id="work" className="w-full max-w-[1200px] mx-auto px-6 py-12">
      <div className="flex flex-col gap-16 md:gap-20">
        {FEATURED_PROJECTS.map((project) => (
          <ProjectItem key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
