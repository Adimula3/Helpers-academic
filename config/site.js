// =============================================================
//  SITE CONFIGURATION  —  edit your business details here
// =============================================================
// This is the single source of truth for brand name, contact
// details and navigation. Change values here and they update
// everywhere across the site.

export const site = {
  // ---- Brand ----
  name: 'Helpers',
  tagline: 'Academic Research & Writing Support',
  description:
    'Helpers is a professional academic support consultancy offering research guidance, dissertation assistance, proofreading, editing and referencing support for students worldwide.',

  // ---- Contact details ----
  // WhatsApp number in international format, digits only (no +, spaces or dashes).
  whatsappNumber: '447000000000',
  // Pretty version shown to users.
  whatsappDisplay: '+44 7000 000000',
  email: 'support@helpers-academic.com',
  phoneDisplay: '+44 7000 000000',

  // Office / availability line shown in the footer & contact page.
  hours: 'Support available 24/7 · Mon–Sun',
  location: 'United Kingdom · Serving students worldwide',

  // ---- Production URL (used for SEO / Open Graph) ----
  url: 'https://helpers-academic.com',

  // ---- Social links (leave blank to hide) ----
  socials: {
    instagram: '',
    facebook: '',
    linkedin: '',
    x: '',
  },
};

// Default WhatsApp greeting used by chat buttons.
export const whatsappMessage =
  "Hello Helpers, I'd like to enquire about academic support.";

// Build a ready-to-use WhatsApp deep link.
export function whatsappLink(message = whatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

// ---- Primary navigation ----
export const navLinks = [
  { label: 'Services', href: '/services' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

// ---- Footer link groups ----
export const footerNav = {
  Services: [
    { label: 'Assignment Guidance', href: '/services#assignment-guidance' },
    { label: 'Dissertation Support', href: '/services#dissertation-support' },
    { label: 'Proofreading & Editing', href: '/services#proofreading-editing' },
    { label: 'Referencing Support', href: '/services#referencing-support' },
    { label: 'All Services', href: '/services' },
  ],
  Company: [
    { label: 'About Helpers', href: '/about' },
    { label: 'How It Works', href: '/how-it-works' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],
  Legal: [
    { label: 'Academic Integrity Policy', href: '/academic-integrity-policy' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Service', href: '/terms-of-service' },
  ],
};
