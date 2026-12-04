export const CONTACT = {
  name: 'Olalekan Ajimati',
  whatsappDisplay: '+234 814 043 2362',
  whatsappNumber: '2348140432362',
  primaryEmail: 'olalekan@stemuluskidstech.com',
  ccEmail: 'ajimatimati@gmail.com',
  githubUrl: 'https://github.com/ajimatimati',
  linkedinUrl: 'https://www.linkedin.com/in/ajimatiolalekan',
} as const;

export type EngagementOption =
  | 'Custom Project'
  | 'Monthly Partnership'
  | 'Website Revamp'
  | 'Not sure yet';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body = ''): string {
  const params = new URLSearchParams();
  params.set('cc', CONTACT.ccEmail);
  params.set('subject', subject);
  if (body) params.set('body', body);
  // URLSearchParams encodes spaces as '+', which some mail clients show literally; use %20
  return `mailto:${CONTACT.primaryEmail}?${params.toString().replace(/\+/g, '%20')}`;
}

export function buildGmailComposeUrl(subject: string, body = ''): string {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: CONTACT.primaryEmail,
    cc: CONTACT.ccEmail,
    su: subject,
    body,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}
