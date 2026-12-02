import { Button } from './Button';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

const CONTACT_MAILTO =
  'mailto:ajimatimati@gmail.com?subject=Engineering%20Partnership%20%E2%80%94%20Olalekan%20Ajimati';

const CUSTOM_PROJECT_MAILTO =
  'mailto:ajimatimati@gmail.com?subject=Custom%20Web%20Project%20%E2%80%94%20Olalekan%20Ajimati';

export function PricingSection() {
  const { ref, isInView } = useInViewAnimation<HTMLElement>(0.1);

  return (
    <section id="services" ref={ref} className="w-full py-12 px-6">
      <div className="max-w-[1200px] mx-auto flex md:justify-end">
        <div className="w-full md:max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Dark */}
          <div
            className={`rounded-[40px] bg-[#051A24] pl-10 pr-10 md:pr-24 pt-10 pb-10 flex flex-col justify-between min-h-[380px] shadow-[0_12px_36px_rgba(5,26,36,0.18),inset_0_2px_10px_rgba(255,255,255,0.18)] ${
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

              <div className="mt-10">
                <div className="text-2xl font-medium text-[#F6FCFF] tracking-tight">
                  $3,000
                </div>
                <div className="text-sm text-[#E0EBF0]/70 mt-1">Monthly</div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button href={CONTACT_MAILTO} variant="primary" className="border border-white/15">
                Start a chat
              </Button>
              <Button href="#work" variant="secondary">
                How it works
              </Button>
            </div>
          </div>

          {/* Card 2: Light */}
          <div
            className={`rounded-[40px] bg-white pl-10 pr-10 md:pr-24 pt-10 pb-10 flex flex-col justify-between min-h-[380px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] ${
              isInView ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ animationDelay: '0.2s' }}
          >
            <div>
              <h3 className="text-[22px] font-medium text-[#0D212C] tracking-tight">
                Custom Project
              </h3>
              <p className="mt-4 text-sm md:text-base text-[#051A24]/80 leading-relaxed">
                Fixed scope, fixed timeline.
                <br />
                Same craft, production standards.
              </p>

              <div className="mt-10">
                <div className="text-2xl font-medium text-[#0D212C] tracking-tight">
                  $1,500
                </div>
                <div className="text-sm text-[#273C46] mt-1">Minimum</div>
              </div>
            </div>

            <div className="mt-10 flex items-center">
              <Button href={CUSTOM_PROJECT_MAILTO} variant="tertiary">
                Start a chat
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
