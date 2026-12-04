import { Button } from './Button';
import { EngagementOption } from '../data/contact';

interface BottomNavProps {
  onOpenChat: (contextLabel: string) => void;
  onOpenQuote: (engagement: EngagementOption) => void;
}

export function BottomNav({ onOpenChat, onOpenQuote }: BottomNavProps) {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-3 sm:gap-5 bg-white/95 backdrop-blur-md rounded-full pl-6 pr-2.5 py-2 shadow-[0_0_0_0.5px_rgba(5,26,36,0.08),0_4px_12px_rgba(5,26,36,0.08),0_16px_36px_rgba(5,26,36,0.12),inset_0_1px_1px_rgba(255,255,255,0.9)]">
        <a
          href="#top"
          aria-label="Back to top"
          className="font-mondwest text-2xl font-semibold text-[#051A24] leading-none tracking-tight hover:opacity-75 transition-opacity pr-1"
        >
          OA
        </a>
        <Button
          onClick={() => onOpenQuote('Custom Project')}
          variant="tertiary"
          className="!py-2.5 !px-4 sm:!px-5 text-xs sm:text-sm"
        >
          Your move
        </Button>
        <Button
          onClick={() => onOpenChat('Project Inquiry')}
          variant="primary"
          className="!py-2.5 !px-5 sm:!px-6 text-xs sm:text-sm"
        >
          Start a chat
        </Button>
      </div>
    </div>
  );
}
