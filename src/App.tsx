import { useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Button } from './components/Button';
import { TestimonialSection } from './components/TestimonialSection';
import { PricingSection } from './components/PricingSection';
import { ProjectsSection } from './components/ProjectsSection';
import { PartnerSection } from './components/PartnerSection';
import { Footer } from './components/Footer';
import { CopyrightBar } from './components/CopyrightBar';
import { BottomNav } from './components/BottomNav';
import { ContactModal } from './components/ContactModal';
import { QuoteModal } from './components/QuoteModal';
import { MARQUEE_PROJECTS } from './data/projects';
import { EngagementOption } from './data/contact';
import { useInViewAnimation } from './hooks/useInViewAnimation';

export default function App() {
  const { ref: heroRef, isInView: heroInView } = useInViewAnimation<HTMLElement>(0.05);
  const duplicatedMarquee = [...MARQUEE_PROJECTS, ...MARQUEE_PROJECTS];

  const [chatOpen, setChatOpen] = useState(false);
  const [chatContext, setChatContext] = useState('Project Inquiry');

  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteModel, setQuoteModel] = useState<EngagementOption>('Custom Project');

  const openChat = (contextLabel = 'Project Inquiry') => {
    setQuoteOpen(false);
    setChatContext(contextLabel);
    setChatOpen(true);
  };

  const openQuote = (engagement: EngagementOption = 'Custom Project') => {
    setChatOpen(false);
    setQuoteModel(engagement);
    setQuoteOpen(true);
  };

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
              digital products — combining systems-level analytical rigor with
              modern frontend and backend engineering.
            </p>
            <p>
              My practice is deliberately focused. I architect, design, and ship
              every project directly with founders and product teams, moving
              fast without cutting corners on performance or craft.
            </p>
            <p>
              Available for dedicated monthly partnerships and custom-scoped
              builds — quoted transparently around your goals and timeline.
            </p>
          </div>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-3 md:gap-4 mt-5 md:mt-6 ${
              heroInView ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ animationDelay: '0.5s' }}
          >
            <Button onClick={() => openChat('Project Inquiry')} variant="primary">
              Start a chat
            </Button>
            <Button
              onClick={() => openQuote('Custom Project')}
              variant="secondary"
            >
              <span>Your move</span>
              <ArrowUpRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Quick Anchor to Live Projects */}
          <div
            className={`mt-4 ${heroInView ? 'animate-fade-in-up' : 'opacity-0'}`}
            style={{ animationDelay: '0.58s' }}
          >
            <a
              href="#work"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#273C46]/75 hover:text-[#051A24] transition-colors"
            >
              <span>View {MARQUEE_PROJECTS.length} live projects</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>

        {/* 2. INFINITE MARQUEE (every card jumps directly to its showcase item) */}
        <section
          aria-label="Completed web projects showcase"
          className="w-full mt-16 md:mt-20 mb-16 overflow-hidden"
        >
          <div className="animate-marquee py-4">
            {duplicatedMarquee.map((item, idx) => (
              <a
                key={`${item.id}-${idx}`}
                href={`#project-${item.id}`}
                aria-label={`Jump to ${item.title}`}
                className="shrink-0 mx-3 rounded-2xl overflow-hidden shadow-lg border border-[#051A24]/8 bg-[#051A24]/[0.03] block hover:opacity-95 transition-opacity"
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
              </a>
            ))}
          </div>
        </section>

        {/* 3. TESTIMONIAL QUOTE SECTION */}
        <TestimonialSection />

        {/* 4. FLEXIBLE ENGAGEMENT SECTION */}
        <PricingSection onOpenChat={openChat} onOpenQuote={openQuote} />

        {/* 5. PROJECTS SECTION */}
        <ProjectsSection />

        {/* 6. PARTNER SECTION */}
        <PartnerSection onOpenChat={openChat} onOpenQuote={openQuote} />
      </main>

      {/* 7. FOOTER */}
      <Footer onOpenChat={openChat} onOpenQuote={openQuote} />

      {/* 8. COPYRIGHT BAR */}
      <CopyrightBar />

      {/* 9. FIXED BOTTOM NAV */}
      <BottomNav onOpenChat={openChat} onOpenQuote={openQuote} />

      {/* 10. DIRECT CHAT & YOUR MOVE QUOTE MODALS */}
      <ContactModal
        open={chatOpen}
        contextLabel={chatContext}
        onClose={() => setChatOpen(false)}
        onSwitchToQuote={() =>
          openQuote(
            chatContext === 'Monthly Partnership'
              ? 'Monthly Partnership'
              : 'Custom Project'
          )
        }
      />
      <QuoteModal
        open={quoteOpen}
        initialEngagement={quoteModel}
        onClose={() => setQuoteOpen(false)}
        onSwitchToChat={() => openChat(quoteModel)}
      />
    </div>
  );
}
