import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MARQUEE_PROJECTS } from '../data/projects';
import { EngagementOption } from '../data/contact';
import { Button } from './Button';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

interface TrailItem {
  id: number;
  x: number;
  y: number;
  rotation: number;
  src: string;
  alt: string;
  createdAt: number;
}

interface PartnerSectionProps {
  onOpenChat: (contextLabel: string) => void;
  onOpenQuote: (engagement: EngagementOption) => void;
}

const SPAWN_INTERVAL_MS = 80;
const LIFETIME_MS = 1000;

export function PartnerSection({
  onOpenChat,
  onOpenQuote,
}: PartnerSectionProps) {
  const { ref: sectionRef, isInView } = useInViewAnimation<HTMLElement>(0.1);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lastSpawnRef = useRef<number>(0);
  const nextIdRef = useRef<number>(1);
  const imageIndexRef = useRef<number>(0);
  const [trails, setTrails] = useState<TrailItem[]>([]);

  useEffect(() => {
    if (trails.length === 0) return;

    let rafId = 0;
    const tick = () => {
      const now = performance.now();
      setTrails((prev) => {
        const filtered = prev.filter((item) => now - item.createdAt < LIFETIME_MS);
        return filtered.length === prev.length ? prev : filtered;
      });
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [trails.length]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const now = performance.now();
    if (now - lastSpawnRef.current < SPAWN_INTERVAL_MS) return;

    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const project =
      MARQUEE_PROJECTS[imageIndexRef.current % MARQUEE_PROJECTS.length];
    imageIndexRef.current += 1;
    lastSpawnRef.current = now;

    const rotation = Math.random() * 20 - 10;
    const newItem: TrailItem = {
      id: nextIdRef.current++,
      x,
      y,
      rotation,
      src: project.poster,
      alt: project.title,
      createdAt: now,
    };

    setTrails((prev) => [...prev.slice(-18), newItem]);
  };

  return (
    <section ref={sectionRef} className="w-full py-12 px-6">
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="relative max-w-7xl mx-auto py-36 md:py-48 px-6 rounded-[40px] bg-white shadow-[0_4px_30px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col items-center justify-center text-center"
      >
        {/* Cursor-Spawned Project Thumbnails */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          {trails.map((item) => (
            <img
              key={item.id}
              src={item.src}
              alt=""
              className="animate-trail-item pointer-events-none absolute w-40 md:w-52 h-28 md:h-36 object-cover rounded-2xl shadow-xl border border-black/5 select-none"
              style={
                {
                  left: `${item.x}px`,
                  top: `${item.y}px`,
                  '--trail-rot': `${item.rotation.toFixed(2)}deg`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        {/* Centered Heading */}
        <h2
          className={`relative z-10 font-mondwest text-[48px] md:text-[64px] lg:text-[80px] leading-[1.05] text-[#0D212C] tracking-tight mb-12 ${
            isInView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{ animationDelay: '0.1s' }}
        >
          Partner with me
        </h2>

        {/* Primary Chat + Your Move Quote CTAs */}
        <div
          className={`relative z-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 ${
            isInView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{ animationDelay: '0.2s' }}
        >
          <Button
            onClick={() => onOpenChat('Partnership Inquiry')}
            variant="primary"
            className="!pl-2.5 !pr-7 !py-2.5 text-sm md:text-base gap-3"
          >
            <img
              src={`${import.meta.env.BASE_URL}studio-workspace.webp`}
              alt="Olalekan Ajimati studio"
              className="w-10 h-10 rounded-full object-cover ring-1 ring-white/25 shrink-0"
            />
            <span>Start chat with Olalekan</span>
          </Button>

          <Button
            onClick={() => onOpenQuote('Custom Project')}
            variant="tertiary"
            className="!py-4 !px-7 text-sm md:text-base"
          >
            <span>Your move</span>
            <ArrowUpRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
