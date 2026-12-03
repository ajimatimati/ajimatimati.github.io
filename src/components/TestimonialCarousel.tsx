import { useEffect, useState, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

const BASE_TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Tunde Adebayo',
    role: 'Founder, Errand Global Real Estate',
    quote:
      'Olalekan turned our entire property catalogue into a fast, trustworthy digital platform. Client inquiries doubled within weeks of launch, and the admin workflow is effortless for our team.',
    avatar:
      'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=160',
  },
  {
    id: 't2',
    name: 'Dr. Emmanuel Okafor',
    role: 'Product Lead, IncogniCare',
    quote:
      'Few developers understand clinical privacy and frontend polish at the same level. Olalekan engineered our stateless telemedicine PWA with remarkable speed and clarity.',
    avatar:
      'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=160',
  },
  {
    id: 't3',
    name: 'Folake Adeyemi',
    role: 'Creative Director, ṢỌRẸ́ Maison',
    quote:
      'Every typographic detail, lookbook transition, and studio consultation flow felt bespoke. Olalekan translated Yoruba Adire craftsmanship into a restrained digital maison experience.',
    avatar:
      'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=160',
  },
  {
    id: 't4',
    name: 'Amaka Nwosu',
    role: 'Co-Founder, STEMulus Kids Tech',
    quote:
      'From interactive coding sandboxes to 46 structured curriculum slide decks, Olalekan built an EdTech experience that keeps students engaged and gives parents complete confidence.',
    avatar:
      'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=160',
  },
  {
    id: 't5',
    name: 'David Mensah',
    role: 'Engineering Advisor, weTag Mobility',
    quote:
      'From spatial corridor estimation to real-time telemetry interfaces, Olalekan thinks like a systems engineer while obsessing over every millisecond of user experience.',
    avatar:
      'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=160',
  },
];

// Tripled array for seamless infinite scrolling
const TRIPLED_TESTIMONIALS = [
  ...BASE_TESTIMONIALS,
  ...BASE_TESTIMONIALS,
  ...BASE_TESTIMONIALS,
];

const CARD_GAP = 24; // gap-6

export function TestimonialCarousel() {
  const { ref, isInView } = useInViewAnimation<HTMLElement>(0.1);
  const total = BASE_TESTIMONIALS.length;
  // Start in the middle cycle so prev/next wrap smoothly
  const [currentIndex, setCurrentIndex] = useState(total);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [cardWidth, setCardWidth] = useState(427.5);
  const resetTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const updateWidth = () => {
      if (window.innerWidth < 768) {
        setCardWidth(window.innerWidth - 48);
      } else {
        setCardWidth(427.5);
      }
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const handleNext = useCallback(() => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  }, []);

  const handlePrev = useCallback(() => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev - 1);
  }, []);

  // Seamless infinite wrap when reaching the first or third copy
  useEffect(() => {
    if (currentIndex >= total * 2) {
      resetTimeoutRef.current = window.setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(total);
      }, 820);
    } else if (currentIndex < total) {
      resetTimeoutRef.current = window.setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(total * 2 - 1);
      }, 820);
    }
    return () => {
      if (resetTimeoutRef.current !== null) {
        window.clearTimeout(resetTimeoutRef.current);
      }
    };
  }, [currentIndex, total]);

  // Auto-scroll every 3 seconds, pausing on hover
  useEffect(() => {
    if (isPaused) return;
    const interval = window.setInterval(() => {
      handleNext();
    }, 3000);
    return () => window.clearInterval(interval);
  }, [isPaused, handleNext]);

  const translateX = -(currentIndex * (cardWidth + CARD_GAP));

  return (
    <section
      ref={ref}
      className="w-full py-20 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Header Row */}
      <div className="max-w-[1200px] mx-auto px-6">
        <div
          className={`md:max-w-4xl md:ml-auto flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 ${
            isInView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{ animationDelay: '0.1s' }}
        >
          <h2 className="text-[32px] md:text-[40px] lg:text-[44px] leading-[1.1] text-[#0D212C] tracking-tight">
            What <span className="font-mondwest">builders</span> say
          </h2>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-black text-black"
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="text-sm font-medium text-[#051A24]">
              Verified 5/5
            </span>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div
          className={`md:max-w-4xl md:ml-auto flex items-center gap-3 mb-8 ${
            isInView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{ animationDelay: '0.2s' }}
        >
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="w-12 h-12 rounded-full border border-[#0D212C]/20 flex items-center justify-center text-[#0D212C] hover:bg-[#051A24] hover:text-white hover:border-[#051A24] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="w-12 h-12 rounded-full border border-[#0D212C]/20 flex items-center justify-center text-[#0D212C] hover:bg-[#051A24] hover:text-white hover:border-[#051A24] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Track */}
      <div className="px-6 md:px-[max(1.5rem,calc((100vw-1200px)/2+1.5rem))]">
        <div
          className="flex gap-6 py-4"
          style={{
            transform: `translate3d(${translateX}px, 0, 0)`,
            transition: isTransitioning
              ? 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
              : 'none',
          }}
        >
          {TRIPLED_TESTIMONIALS.map((item, idx) => {
            const isExited = idx < currentIndex;
            return (
              <article
                key={`${item.id}-${idx}`}
                style={{ width: `${cardWidth}px` }}
                className={`shrink-0 bg-white rounded-[32px] md:rounded-[40px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] px-6 md:pl-10 md:pr-24 py-8 flex flex-col justify-between transition-all duration-700 ${
                  isExited
                    ? 'opacity-35 scale-[0.94]'
                    : 'opacity-100 scale-100'
                }`}
              >
                <div>
                  {/* Custom SVG Quote Mark Icon */}
                  <svg
                    width="28"
                    height="22"
                    viewBox="0 0 28 22"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="mb-6 text-[#051A24]"
                    aria-hidden="true"
                  >
                    <path
                      d="M11.4 0.8C5.4 2.8 1.4 7.7 1.4 14.2C1.4 18.6 4.4 21.4 8.2 21.4C11.6 21.4 14.1 18.9 14.1 15.7C14.1 12.6 11.8 10.4 8.9 10.4C8.1 10.4 7.3 10.6 6.8 10.9C7.4 7.4 9.7 4.9 13.1 3.7L11.4 0.8ZM25.2 0.8C19.2 2.8 15.2 7.7 15.2 14.2C15.2 18.6 18.2 21.4 22 21.4C25.4 21.4 27.9 18.9 27.9 15.7C27.9 12.6 25.6 10.4 22.7 10.4C21.9 10.4 21.1 10.6 20.6 10.9C21.2 7.4 23.5 4.9 26.9 3.7L25.2 0.8Z"
                      fill="currentColor"
                    />
                  </svg>

                  <p className="text-base text-[#0D212C] leading-relaxed">
                    {item.quote}
                  </p>
                </div>

                <div className="mt-8 flex items-center gap-3.5">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-12 h-12 rounded-full object-cover shrink-0 bg-[#051A24]/10"
                  />
                  <div className="min-w-0">
                    <div className="font-semibold text-sm text-[#051A24] truncate">
                      {item.name}
                    </div>
                    <div className="text-xs text-[#273C46] truncate mt-0.5">
                      → {item.role}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
