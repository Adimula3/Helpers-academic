import LegalLayout from '@/components/LegalLayout';
import { buildMetadata } from '@/config/seo';
import { site } from '@/config/site';

export const metadata = buildMetadata({
  title: 'Privacy Policy',
  description: `How ${site.name} collects, uses and protects your personal information.`,
  path: '/privacy-policy',
});

const sections = [
  {
    heading: 'Introduction',
    body: [
      `${site.name} (“we”, “us”, “our”) is committed to protecting your privacy. This policy explains what personal information we collect, how we use it, and the choices you have. By using our website and services, you agree to the practices described here.`,
    ],
  },
  {
    heading: 'Information We Collect',
    body: [
      'We collect information you provide directly to us, such as when you request a quote, submit an enquiry or contact us. This may include:',
      {
        list: [
          'Your name and contact details (email, phone/WhatsApp number)',
          'Details of the academic support you are requesting',
          'Documents or files you choose to share with us',
          'Any other information you include in your communications',
        ],
      },
      'We also collect limited technical data automatically, such as device and browser information, to operate and improve our website.',
    ],
  },
  {
    heading: 'How We Use Your Information',
    body: [
      'We use your information to:',
      {
        list: [
          'Provide quotes and deliver the academic support you request',
          'Communicate with you about your enquiry',
          'Improve our services and website experience',
          'Comply with legal and regulatory obligations',
        ],
      },
    ],
  },
  {
    heading: 'Confidentiality',
    body: [
      'Confidentiality is central to our service. We treat your identity, documents and communications as strictly private. We do not sell your information, and we never share your work or personal details with third parties except as necessary to provide our service or as required by law.',
    ],
  },
  {
    heading: 'Data Security',
    body: [
      'We use appropriate technical and organisational measures to protect your information against unauthorised access, loss or misuse. While no method of transmission over the internet is completely secure, we work hard to safeguard your data.',
    ],
  },
  {
    heading: 'Data Retention',
    body: [
      'We retain your information only for as long as necessary to fulfil the purposes described in this policy, or as required by law. You may request deletion of your data at any time.',
    ],
  },
  {
    heading: 'Your Rights',
    body: [
      'Depending on your location, you may have rights to access, correct, delete or restrict the use of your personal data, and to object to certain processing. To exercise these rights, please contact us.',
    ],
  },
  {
    heading: 'Cookies',
    body: [
      'Our website may use essential cookies and similar technologies to function correctly and understand how the site is used. You can control cookies through your browser settings.',
    ],
  },
  {
    heading: 'Contact Us',
    body: [
      `If you have questions about this Privacy Policy or how we handle your data, please contact us at ${site.email}.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      updated="1 June 2026"
      intro="Your privacy matters to us. This policy explains how we collect, use and protect your personal information."
      sections={sections}
      breadcrumb={[{ label: 'Privacy Policy' }]}
    />
  );
}
