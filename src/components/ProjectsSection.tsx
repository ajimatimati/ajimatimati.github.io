import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECTS, type FeaturedProject } from '../data/projects';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

function ProjectItem({ project }: { project: FeaturedProject }) {
  const { ref, isInView } = useInViewAnimation<HTMLElement>(0.08);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const primaryHref = project.liveUrl ?? project.repoUrl;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const mediaElement = (
    <div className="relative w-full aspect-[16/10] overflow-hidden rounded-2xl shadow-lg border border-[#051A24]/8 bg-[#051A24]/[0.03]">
      <video
        ref={videoRef}
        src={project.video}
        poster={project.poster}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-label={project.alt}
        className="w-full h-full object-cover block transition-transform duration-700 ease-out group-hover:scale-[1.015]"
      />
    </div>
  );

  return (
    <article
      id={`project-${project.id}`}
      ref={ref}
      className={`w-full scroll-mt-12 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}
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

      {/* Full-Width Active Hero Video */}
      {primaryHref ? (
        <a
          href={primaryHref}
          target="_blank"
          rel="noopener noreferrer"
          className="group block"
        >
          {mediaElement}
        </a>
      ) : (
        <div className="group block">{mediaElement}</div>
      )}
    </article>
  );
}

export function ProjectsSection() {
  return (
    <section id="work" className="w-full max-w-[1200px] mx-auto px-6 pt-16 pb-12">
      <div className="flex flex-col gap-16 md:gap-20">
        {FEATURED_PROJECTS.map((project) => (
          <ProjectItem key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
