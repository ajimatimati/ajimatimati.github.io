import { ArrowUpRight } from 'lucide-react';
import { Button } from './Button';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

const CONTACT_MAILTO =
  'mailto:ajimatimati@gmail.com?subject=Project%20Inquiry%20%E2%80%94%20Olalekan%20Ajimati';

export function Footer() {
  const { ref, isInView } = useInViewAnimation<HTMLElement>(0.1);

  return (
    <footer
      ref={ref}
      className="w-full py-12 px-6 max-w-[1200px] mx-auto border-t border-[#051A24]/8"
    >
      <div
        className={`flex flex-col md:flex-row items-start md:items-center justify-between gap-10 ${
          isInView ? 'animate-fade-in-up' : 'opacity-0'
        }`}
        style={{ animationDelay: '0.1s' }}
      >
        {/* Left: Primary CTA */}
        <div>
          <Button href={CONTACT_MAILTO} variant="primary">
            Start a chat
          </Button>
        </div>

        {/* Right: Arrow icon + two link columns */}
        <div className="flex items-start gap-8 md:gap-14">
          <div className="pt-1 text-[#051A24]" aria-hidden="true">
            <ArrowUpRight className="w-5 h-5" />
          </div>

          <div className="grid grid-cols-2 gap-10 md:gap-16">
            <nav aria-label="Primary navigation" className="flex flex-col gap-3">
              <a
                href="#services"
                className="text-base text-[#051A24] hover:opacity-70 transition-opacity"
              >
                Services
              </a>
              <a
                href="#work"
                className="text-base text-[#051A24] hover:opacity-70 transition-opacity"
              >
                Work
              </a>
              <a
                href="#about"
                className="text-base text-[#051A24] hover:opacity-70 transition-opacity"
              >
                About
              </a>
            </nav>

            <nav aria-label="External profiles" className="flex flex-col gap-3">
              <a
                href="https://github.com/ajimatimati"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base text-[#051A24] hover:opacity-70 transition-opacity"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/ajimatiolalekan"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base text-[#051A24] hover:opacity-70 transition-opacity"
              >
                LinkedIn
              </a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
