import { Button } from './components/Button';
import { TestimonialSection } from './components/TestimonialSection';
import { PricingSection } from './components/PricingSection';
import { TestimonialCarousel } from './components/TestimonialCarousel';
import { ProjectsSection } from './components/ProjectsSection';
import { PartnerSection } from './components/PartnerSection';
import { Footer } from './components/Footer';
import { CopyrightBar } from './components/CopyrightBar';
import { BottomNav } from './components/BottomNav';
import { MARQUEE_PROJECTS } from './data/projects';
import { useInViewAnimation } from './hooks/useInViewAnimation';

const CONTACT_MAILTO =
  'mailto:ajimatimati@gmail.com?subject=Project%20Inquiry%20%E2%80%94%20Olalekan%20Ajimati';

export default function App() {
  const { ref: heroRef, isInView: heroInView } = useInViewAnimation<HTMLElement>(0.05);
  const duplicatedMarquee = [...MARQUEE_PROJECTS, ...MARQUEE_PROJECTS];

  return (
    <div id="top" className="min-h-screen bg-white text-[#051A24]">
      <main>
        {/* 1. HERO SECTION */}
        <section
          ref={heroRef}
          className="max-w-[440px] mx-auto px-6 pt-12 md:pt-16"
        >
          {/* Logo Text */}
          <div
            className={`font-mondwest text-[32px] md:text-[40px] lg:text-[44px] font-semibold text-[#051A24] tracking-tight mb-4 leading-none ${
              heroInView ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ animationDelay: '0.1s' }}
          >
            Olalekan Ajimati
          </div>

          {/* Tagline */}
          <p
            className={`font-mono text-xs md:text-sm text-[#051A24] mb-2 ${
              heroInView ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ animationDelay: '0.2s' }}
          >
            The web engineering studio of Olalekan Ajimati
          </p>

          {/* Main Heading */}
          <h1
            className={`text-[32px] md:text-[40px] lg:text-[44px] leading-[1.1] text-[#0D212C] tracking-tight whitespace-nowrap ${
              heroInView ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ animationDelay: '0.3s' }}
          >
            <span className="block">
              Build the <span className="font-mondwest">next wave,</span>
            </span>
            <span className="block">
              the <span className="font-mondwest">bold way.</span>
            </span>
          </h1>

          {/* Description Paragraphs */}
          <div
            className={`flex flex-col gap-6 text-sm md:text-base text-[#051A24] leading-relaxed mt-5 md:mt-6 ${
              heroInView ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ animationDelay: '0.4s' }}
          >
            <p>
              I&rsquo;ve spent over five years building production web
              applications, interactive learning platforms, and full-stack
              digital products — combining public-health analytical rigor with
              modern frontend and backend engineering.
            </p>
            <p>
              My practice is deliberately focused. I architect, design, and ship
              every project directly with founders and product teams, moving
              fast without cutting corners on performance or craft.
            </p>
            <p>Projects start at $1,500 fixed scope or $3,000 per month.</p>
          </div>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-3 md:gap-4 mt-5 md:mt-6 ${
              heroInView ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ animationDelay: '0.5s' }}
          >
            <Button href={CONTACT_MAILTO} variant="primary">
              Start a chat
            </Button>
            <Button href="#work" variant="secondary">
              View projects
            </Button>
          </div>
        </section>

        {/* 2. INFINITE MARQUEE */}
        <section
          aria-label="Completed web projects showcase"
          className="w-full mt-16 md:mt-20 mb-16 overflow-hidden"
        >
          <div className="animate-marquee py-4">
            {duplicatedMarquee.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="shrink-0 mx-3 rounded-2xl overflow-hidden shadow-lg border border-[#051A24]/8 bg-[#051A24]/[0.03]"
              >
                <video
                  src={item.video}
                  poster={item.poster}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  aria-label={item.alt}
                  className="h-[280px] md:h-[500px] w-auto aspect-[16/10] object-cover block"
                />
              </div>
            ))}
          </div>
        </section>

        {/* 3. TESTIMONIAL QUOTE SECTION */}
        <TestimonialSection />

        {/* 4. PRICING SECTION */}
        <PricingSection />

        {/* 5. TESTIMONIAL CAROUSEL */}
        <TestimonialCarousel />

        {/* 6. PROJECTS SECTION */}
        <ProjectsSection />

        {/* 7. PARTNER SECTION */}
        <PartnerSection />
      </main>

      {/* 8. FOOTER */}
      <Footer />

      {/* 9. COPYRIGHT BAR */}
      <CopyrightBar />

      {/* 10. FIXED BOTTOM NAV */}
      <BottomNav />
    </div>
  );
}
