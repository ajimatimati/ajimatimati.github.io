import { ArrowUpRight } from 'lucide-react';
import { Button } from './Button';
import { useInViewAnimation } from '../hooks/useInViewAnimation';
import { EngagementOption } from '../data/contact';

interface PricingSectionProps {
  onOpenChat: (contextLabel: string) => void;
  onOpenQuote: (engagement: EngagementOption) => void;
}

export function PricingSection({
  onOpenChat,
  onOpenQuote,
}: PricingSectionProps) {
  const { ref, isInView } = useInViewAnimation<HTMLElement>(0.1);

  return (
    <section id="services" ref={ref} className="w-full py-12 px-6">
      <div className="max-w-[1200px] mx-auto flex md:justify-end">
        <div className="w-full md:max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Dark | Monthly Partnership */}
          <div
            className={`rounded-[40px] bg-[#051A24] px-10 pt-10 pb-10 flex flex-col justify-between min-h-[390px] shadow-[0_12px_36px_rgba(5,26,36,0.18),inset_0_2px_10px_rgba(255,255,255,0.18)] ${
              isInView ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ animationDelay: '0.1s' }}
          >
            <div>
              <h3 className="text-[22px] font-medium text-[#F6FCFF] tracking-tight">
                Monthly Partnership
              </h3>
              <p className="mt-4 text-sm md:text-base text-[#E0EBF0]/85 leading-relaxed">
                A dedicated full-stack web partner.
                <br />
                You ship directly with Olalekan.
              </p>

              <div className="mt-9">
                <div className="text-2xl font-medium text-[#F6FCFF] tracking-tight">
                  Custom Retainer
                </div>
                <div className="text-sm text-[#E0EBF0]/70 mt-1">
                  Flexible monthly cadence · Tailored to your velocity
                </div>
                <p className="mt-4 pt-4 border-t border-white/10 text-xs text-[#E0EBF0]/65 leading-relaxed">
                  Ongoing product engineering, design iteration, priority
                  turnaround, and direct WhatsApp &amp; email collaboration,
                  quoted around your roadmap.
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button
                onClick={() => onOpenChat('Monthly Partnership')}
                variant="primary"
                className="border border-white/15"
              >
                Start a chat
              </Button>
              <Button
                onClick={() => onOpenQuote('Monthly Partnership')}
                variant="secondary"
              >
                <span>Your move</span>
                <ArrowUpRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Card 2: Light | Custom Project */}
          <div
            className={`rounded-[40px] bg-white px-10 pt-10 pb-10 flex flex-col justify-between min-h-[390px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] border border-[#051A24]/6 ${
              isInView ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ animationDelay: '0.2s' }}
          >
            <div>
              <h3 className="text-[22px] font-medium text-[#0D212C] tracking-tight">
                Custom Project
              </h3>
              <p className="mt-4 text-sm md:text-base text-[#051A24]/80 leading-relaxed">
                Clear scope, milestone delivery.
                <br />
                Same craft, production standards.
              </p>

              <div className="mt-9">
                <div className="text-2xl font-medium text-[#0D212C] tracking-tight">
                  Scoped to Fit
                </div>
                <div className="text-sm text-[#273C46] mt-1">
                  Fixed-milestone quote · Built around your requirements
                </div>
                <p className="mt-4 pt-4 border-t border-[#051A24]/10 text-xs text-[#273C46]/75 leading-relaxed">
                  From high-impact motion sites to full-stack platforms, with
                  architecture, UI craft, and live deployment quoted cleanly
                  after a quick brief.
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button
                onClick={() => onOpenQuote('Custom Project')}
                variant="primary"
              >
                <span>Your move</span>
                <ArrowUpRight className="w-4 h-4" />
              </Button>
              <Button
                onClick={() => onOpenChat('Custom Project')}
                variant="tertiary"
              >
                Start a chat
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
