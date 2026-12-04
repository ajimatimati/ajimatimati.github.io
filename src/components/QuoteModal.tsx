import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  CONTACT,
  EngagementOption,
  buildGmailComposeUrl,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '../data/contact';

interface QuoteModalProps {
  open: boolean;
  initialEngagement?: EngagementOption;
  onClose: () => void;
  onSwitchToChat: () => void;
}

const ENGAGEMENT_OPTIONS: EngagementOption[] = [
  'Custom Project',
  'Monthly Partnership',
  'Website Revamp',
  'Not sure yet',
];

const PROJECT_TYPES = [
  'Web Application',
  'Motion / Brand Site',
  'E-Commerce',
  'HealthTech / EdTech',
  'UI Redesign',
  'Other',
];

const TIMELINES = ['ASAP (2 to 4 weeks)', '1 to 2 months', 'Flexible'];

export function QuoteModal({
  open,
  initialEngagement = 'Custom Project',
  onClose,
  onSwitchToChat,
}: QuoteModalProps) {
  const [name, setName] = useState('');
  const [replyTo, setReplyTo] = useState('');
  const [engagement, setEngagement] =
    useState<EngagementOption>(initialEngagement);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([
    'Web Application',
  ]);
  const [timeline, setTimeline] = useState('1 to 2 months');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [dispatchedVia, setDispatchedVia] = useState<
    'whatsapp' | 'email' | null
  >(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) {
      setEngagement(initialEngagement);
      setError('');
      setDispatchedVia(null);
    }
  }, [open, initialEngagement]);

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

  const toggleType = (item: string) => {
    setSelectedTypes((prev) =>
      prev.includes(item)
        ? prev.length > 1
          ? prev.filter((x) => x !== item)
          : prev
        : [...prev, item]
    );
  };

  const buildBrief = () => {
    const scopeLine = selectedTypes.join(', ');
    const lines = [
      `Hi Olalekan, here is my project brief for a quote:`,
      ``,
      `Name: ${name.trim()}`,
      `Contact: ${replyTo.trim()}`,
      `Engagement: ${engagement}`,
      `Building: ${scopeLine}`,
      `Timeline: ${timeline}`,
      details.trim() ? `\nProject details:\n${details.trim()}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  };

  const briefSubject = `Quote Request (${engagement}) | ${name.trim() || 'New Project'}`;

  const validate = () => {
    if (!name.trim()) {
      setError('Please enter your name so I know who to address.');
      return false;
    }
    if (!replyTo.trim()) {
      setError('Please share your email or WhatsApp number so I can reply with a quote.');
      return false;
    }
    setError('');
    return true;
  };

  const handleSendWhatsApp = () => {
    if (!validate()) return;
    const brief = buildBrief();
    window.open(buildWhatsAppUrl(brief), '_blank', 'noopener,noreferrer');
    setDispatchedVia('whatsapp');
  };

  const handleSendEmail = () => {
    if (!validate()) return;
    const brief = buildBrief();
    window.location.href = buildMailtoUrl(briefSubject, brief);
    setDispatchedVia('email');
  };

  const handleCopyBrief = () => {
    navigator.clipboard?.writeText(buildBrief()).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#051A24]/55 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative z-10 w-full max-w-xl rounded-[32px] bg-white text-[#051A24] p-7 sm:p-9 shadow-[0_24px_80px_rgba(5,26,36,0.28)] border border-[#051A24]/10 max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#273C46]/70">
              Quick Project Brief
            </p>
            <h2
              id="quote-modal-title"
              className="mt-2 font-mondwest text-3xl sm:text-4xl text-[#0D212C] leading-none tracking-tight"
            >
              Your move.
            </h2>
            <p className="mt-2.5 text-sm text-[#273C46] leading-relaxed">
              Share a quick overview of what you need. I&rsquo;ll review your
              brief and get back to you with a clear scope and quote.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote form"
            className="w-9 h-9 rounded-full bg-[#051A24]/5 hover:bg-[#051A24]/10 text-[#051A24] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {dispatchedVia ? (
          <div className="mt-7 space-y-5">
            <div className="rounded-3xl bg-[#051A24]/[0.03] border border-[#051A24]/10 p-6 space-y-3">
              <div className="flex items-center gap-2.5 text-[#051A24]">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <p className="text-base font-semibold">
                  {dispatchedVia === 'whatsapp'
                    ? 'WhatsApp chat opened with your brief'
                    : 'Email draft prepared with your brief'}
                </p>
              </div>
              <p className="text-sm text-[#273C46] leading-relaxed">
                Hit send in{' '}
                {dispatchedVia === 'whatsapp' ? 'WhatsApp' : 'your mail app'} to
                deliver your brief. I&rsquo;ll reply directly to{' '}
                <span className="font-medium text-[#051A24]">{replyTo}</span>{' '}
                with a tailored quote.
              </p>

              <pre className="mt-3 rounded-2xl bg-white border border-[#051A24]/10 p-4 text-xs font-mono text-[#051A24]/85 whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto">
                {buildBrief()}
              </pre>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={buildGmailComposeUrl(briefSubject, buildBrief())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#051A24] hover:bg-[#0B2836] text-white px-4 py-2.5 text-xs font-medium transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                Open in Gmail Web
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={buildWhatsAppUrl(buildBrief())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-[#F3F8FA] border border-[#051A24]/15 text-[#051A24] px-4 py-2.5 text-xs font-medium transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Open WhatsApp
              </a>

              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-[#F3F8FA] border border-[#051A24]/15 text-[#273C46] px-4 py-2.5 text-xs font-medium transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Brief copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy brief
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setDispatchedVia(null)}
                className="ml-auto text-xs font-medium text-[#273C46] hover:text-[#051A24] cursor-pointer"
              >
                Edit details
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendWhatsApp();
            }}
            className="mt-6 space-y-5"
          >
            {/* Name & Contact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1.5">
                <label
                  htmlFor="quote-name"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[#273C46]"
                >
                  Your Name *
                </label>
                <input
                  id="quote-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Tunde Adeyemi"
                  className="w-full rounded-2xl bg-[#051A24]/[0.03] border border-[#051A24]/12 focus:border-[#051A24] px-4 py-2.5 text-sm text-[#051A24] placeholder:text-[#273C46]/45 focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="quote-contact"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[#273C46]"
                >
                  Email or WhatsApp *
                </label>
                <input
                  id="quote-contact"
                  type="text"
                  value={replyTo}
                  onChange={(e) => setReplyTo(e.target.value)}
                  placeholder="you@company.com or +234..."
                  className="w-full rounded-2xl bg-[#051A24]/[0.03] border border-[#051A24]/12 focus:border-[#051A24] px-4 py-2.5 text-sm text-[#051A24] placeholder:text-[#273C46]/45 focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Engagement Style */}
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#273C46]">
                Engagement Style
              </p>
              <div className="flex flex-wrap gap-2">
                {ENGAGEMENT_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setEngagement(opt)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      engagement === opt
                        ? 'bg-[#051A24] text-white'
                        : 'bg-[#051A24]/[0.04] hover:bg-[#051A24]/10 text-[#051A24]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* What are you building? */}
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#273C46]">
                What are you building?
              </p>
              <div className="flex flex-wrap gap-2">
                {PROJECT_TYPES.map((item) => {
                  const active = selectedTypes.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleType(item)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#051A24] text-white'
                          : 'bg-[#051A24]/[0.04] hover:bg-[#051A24]/10 text-[#051A24]'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Timeline */}
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#273C46]">
                Target Timeline
              </p>
              <div className="flex flex-wrap gap-2">
                {TIMELINES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTimeline(t)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      timeline === t
                        ? 'bg-[#051A24] text-white'
                        : 'bg-[#051A24]/[0.04] hover:bg-[#051A24]/10 text-[#051A24]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Project Details */}
            <div className="space-y-1.5">
              <label
                htmlFor="quote-details"
                className="block font-mono text-[11px] uppercase tracking-wider text-[#273C46]"
              >
                Project goals, links, or notes
              </label>
              <textarea
                id="quote-details"
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Tell me briefly what you want to launch or improve, any reference links, or specific features..."
                className="w-full rounded-2xl bg-[#051A24]/[0.03] border border-[#051A24]/12 focus:border-[#051A24] px-4 py-3 text-sm text-[#051A24] placeholder:text-[#273C46]/45 focus:outline-none resize-none transition-colors"
              />
            </div>

            {error && (
              <p className="text-xs font-medium text-[#051A24] bg-[#051A24]/[0.06] rounded-xl px-4 py-2.5">
                {error}
              </p>
            )}

            {/* Submit Actions */}
            <div className="pt-2 space-y-3">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#051A24] hover:bg-[#0B2836] text-white px-5 py-3 text-sm font-medium transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send via WhatsApp
                </button>
                <button
                  type="button"
                  onClick={handleSendEmail}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-[#F3F8FA] border border-[#051A24]/18 text-[#051A24] px-5 py-3 text-sm font-medium transition-colors cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  Send via Email
                </button>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-[#273C46]/75 pt-1">
                <span>
                  Delivered to {CONTACT.primaryEmail} (CC: {CONTACT.ccEmail}) or{' '}
                  {CONTACT.whatsappDisplay}
                </span>
                <button
                  type="button"
                  onClick={onSwitchToChat}
                  className="font-medium text-[#051A24] hover:opacity-70 transition-opacity shrink-0 text-left sm:text-right cursor-pointer"
                >
                  Direct chat instead
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
