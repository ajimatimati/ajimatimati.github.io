import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  CONTACT,
  buildGmailComposeUrl,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '../data/contact';

interface ContactModalProps {
  open: boolean;
  contextLabel?: string;
  onClose: () => void;
  onSwitchToQuote: () => void;
}

export function ContactModal({
  open,
  contextLabel = 'Project Inquiry',
  onClose,
  onSwitchToQuote,
}: ContactModalProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const subject = `${contextLabel} — Olalekan Ajimati`;
  const greeting =
    contextLabel === 'Monthly Partnership'
      ? 'Hi Olalekan, I saw your portfolio and would like to chat about a Monthly Partnership.'
      : contextLabel === 'Custom Project'
        ? 'Hi Olalekan, I saw your portfolio and would like to discuss a Custom Project.'
        : 'Hi Olalekan, I just explored your portfolio and would love to discuss working together.';

  const whatsappHref = buildWhatsAppUrl(greeting);
  const mailtoHref = buildMailtoUrl(subject, `${greeting}\n\n`);
  const gmailHref = buildGmailComposeUrl(subject, `${greeting}\n\n`);

  const copyText = (text: string, field: 'email' | 'phone') => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 2200);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#051A24]/55 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Panel */}
      <div className="relative z-10 w-full max-w-lg rounded-[32px] bg-white text-[#051A24] p-7 sm:p-9 shadow-[0_24px_80px_rgba(5,26,36,0.28)] border border-[#051A24]/10 max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#273C46]/70">
              Direct Channels · {contextLabel}
            </p>
            <h2
              id="contact-modal-title"
              className="mt-2 font-mondwest text-3xl sm:text-4xl text-[#0D212C] leading-none tracking-tight"
            >
              Start a chat
            </h2>
            <p className="mt-2.5 text-sm text-[#273C46] leading-relaxed">
              Reach me directly on WhatsApp for the fastest reply, or send an
              email straight to both of my inboxes.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="w-9 h-9 rounded-full bg-[#051A24]/5 hover:bg-[#051A24]/10 text-[#051A24] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-7 space-y-3.5">
          {/* Channel 1: WhatsApp Direct */}
          <div className="rounded-3xl bg-[#051A24] text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <span className="w-10 h-10 rounded-full bg-white/12 text-white flex items-center justify-center shrink-0 mt-0.5">
                <MessageCircle className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm font-medium text-white">WhatsApp Direct</p>
                <p className="font-mono text-xs text-white/75 mt-0.5">
                  {CONTACT.whatsappDisplay}
                </p>
                <p className="text-xs text-white/60 mt-1">
                  Fastest response for quick questions &amp; calls
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => copyText(CONTACT.whatsappDisplay, 'phone')}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/12 hover:bg-white/20 text-white px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-[#F3F8FA] text-[#051A24] px-4 py-2 text-xs font-semibold transition-colors"
              >
                Chat now
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Channel 2: Primary Email + CC */}
          <div className="rounded-3xl bg-[#051A24]/[0.03] border border-[#051A24]/10 p-5 space-y-4">
            <div className="flex items-start gap-3.5">
              <span className="w-10 h-10 rounded-full bg-white border border-[#051A24]/10 text-[#051A24] flex items-center justify-center shrink-0 mt-0.5">
                <Mail className="w-4 h-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-[#051A24]">Direct Email</p>
                <p className="font-mono text-xs text-[#051A24] break-all mt-0.5">
                  {CONTACT.primaryEmail}
                </p>
                <p className="font-mono text-[11px] text-[#273C46]/75 break-all mt-0.5">
                  CC: {CONTACT.ccEmail}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#051A24] hover:bg-[#0B2836] text-white px-4 py-2 text-xs font-medium transition-colors"
              >
                Open Mail App
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={gmailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-[#F3F8FA] border border-[#051A24]/12 text-[#051A24] px-4 py-2 text-xs font-medium transition-colors"
              >
                Compose in Gmail
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() =>
                  copyText(`${CONTACT.primaryEmail}, ${CONTACT.ccEmail}`, 'email')
                }
                className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-[#F3F8FA] border border-[#051A24]/12 text-[#273C46] px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Emails copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy emails
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Handoff to Your Move Quote Brief */}
        <div className="mt-6 pt-5 border-t border-[#051A24]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-[#273C46]">
            Prefer to share your scope first and receive a tailored quote?
          </p>
          <button
            type="button"
            onClick={onSwitchToQuote}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#051A24] hover:opacity-70 transition-opacity shrink-0 cursor-pointer"
          >
            Your move — quick brief
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
