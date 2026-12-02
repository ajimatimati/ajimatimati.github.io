import { useEffect, useRef, useState } from 'react';
import { Quote } from 'lucide-react';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

export function TestimonialSection() {
  const { ref: sectionRef, isInView } = useInViewAnimation<HTMLElement>(0.1);
  const imageContainerRef = useRef<HTMLDivElement | null>(null);
  const [parallaxOffset, setParallaxOffset] = useState(0);

  useEffect(() => {
    const el = imageContainerRef.current;
    if (!el) return;

    let isVisible = false;
    let rafId: number | null = null;

    const updateParallax = () => {
      rafId = null;
      if (!el || !isVisible) return;
      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      // Normalized progress from 0 (entering bottom) to 1 (leaving top)
      const progress =
        (viewportHeight - rect.top) / (viewportHeight + rect.height);
      const clamped = Math.max(0, Math.min(1, progress));
      // Centered parallax sweep totaling up to 200px max travel (-80px to +80px / capped at 200px range)
      const offset = (clamped - 0.5) * 140;
      setParallaxOffset(Math.max(-200, Math.min(200, offset)));
    };

    const handleScroll = () => {
      if (!isVisible || rafId !== null) return;
      rafId = window.requestAnimationFrame(updateParallax);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          if (isVisible && rafId === null) {
            rafId = window.requestAnimationFrame(updateParallax);
          }
        });
      },
      { threshold: 0, rootMargin: '120px 0px' }
    );

    observer.observe(el);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-12 md:py-16 px-6 max-w-2xl mx-auto text-center flex flex-col items-center"
    >
      {/* Quote Icon */}
      <div
        className={`mb-6 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}
        style={{ animationDelay: '0.1s' }}
      >
        <Quote className="w-6 h-6 text-slate-900" aria-hidden="true" />
      </div>

      {/* Large Quote Text */}
      <blockquote
        className={`text-[32px] md:text-[40px] lg:text-[44px] leading-[1.1] text-[#0D212C] tracking-tight ${
          isInView ? 'animate-fade-in-up' : 'opacity-0'
        }`}
        style={{ animationDelay: '0.2s' }}
      >
        &ldquo;I engineer web products with{' '}
        <span className="font-mondwest">clinical</span> rigor and bold visual
        craft&rdquo;
      </blockquote>

      {/* Author */}
      <p
        className={`mt-6 italic text-sm text-[#273C46] ${
          isInView ? 'animate-fade-in-up' : 'opacity-0'
        }`}
        style={{ animationDelay: '0.3s' }}
      >
        Olalekan Ajimati
      </p>

      {/* Organizations / Experience Strip */}
      <div
        className={`mt-10 flex flex-wrap items-center justify-center gap-8 md:gap-12 text-slate-900 ${
          isInView ? 'animate-fade-in-up' : 'opacity-0'
        }`}
        style={{ animationDelay: '0.4s' }}
      >
        <span className="inline-block min-w-[96px] text-[24px] font-medium tracking-tight text-slate-900">
          STEMulus
        </span>
        <span className="inline-block min-w-[83px] text-[24px] font-medium tracking-tight text-slate-900">
          WHO
        </span>
        <span className="inline-block min-w-[110px] text-[24px] font-medium tracking-tight text-slate-900">
          IncogniHealth
        </span>
      </div>

      {/* Parallax Editorial Workspace Image */}
      <div
        ref={imageContainerRef}
        className={`mt-14 mb-16 w-full flex justify-center ${
          isInView ? 'animate-fade-in-up' : 'opacity-0'
        }`}
        style={{ animationDelay: '0.5s' }}
      >
        <div
          className="w-full max-w-xs will-change-transform"
          style={{
            transform: `translate3d(0, ${parallaxOffset.toFixed(1)}px, 0)`,
          }}
        >
          <img
            src={`${import.meta.env.BASE_URL}studio-workspace.webp`}
            alt="Olalekan Ajimati minimal web engineering workspace"
            className="w-full max-w-xs rounded-2xl shadow-lg object-cover aspect-[3/4]"
          />
        </div>
      </div>
    </section>
  );
}
