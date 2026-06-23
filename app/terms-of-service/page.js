import LegalLayout from '@/components/LegalLayout';
import { buildMetadata } from '@/config/seo';
import { site } from '@/config/site';

export const metadata = buildMetadata({
  title: 'Terms of Service',
  description: `The terms governing your use of ${site.name}'s website and academic support services.`,
  path: '/terms-of-service',
});

const sections = [
  {
    heading: 'Agreement to Terms',
    body: [
      `These Terms of Service (“Terms”) govern your use of the ${site.name} website and services. By accessing our website or engaging our services, you agree to be bound by these Terms. If you do not agree, please do not use our services.`,
    ],
  },
  {
    heading: 'Our Services',
    body: [
      `${site.name} provides academic support, including research guidance, coaching, proofreading, editing, referencing assistance and consultation. Our services are intended to support your learning and help you produce your own original work.`,
      'Our services are provided for educational and reference purposes only and must be used in accordance with our Academic Integrity Policy.',
    ],
  },
  {
    heading: 'Acceptable Use',
    body: [
      'You agree to use our services responsibly and lawfully. In particular, you agree not to:',
      {
        list: [
          'Submit materials we provide as your own unaided work where prohibited',
          'Use our services in any way that breaches your institution’s policies',
          'Misrepresent the nature of the support you have received',
          'Use our website or services for any unlawful purpose',
        ],
      },
    ],
  },
  {
    heading: 'Quotes & Payments',
    body: [
      'Prices shown by our instant quote calculator are estimates only. A final, confirmed quote is provided after consultation. Work commences once the scope and price are agreed. Payment terms will be communicated during your consultation.',
    ],
  },
  {
    heading: 'Revisions',
    body: [
      'We offer revisions to ensure the guidance and support we provide meet the agreed scope. Revision terms will be confirmed as part of your quote.',
    ],
  },
  {
    heading: 'Intellectual Property',
    body: [
      'All content on this website, including text, graphics, logos and design, is the property of ' +
        `${site.name} and is protected by applicable intellectual-property laws. You may not reproduce or distribute it without permission.`,
    ],
  },
  {
    heading: 'Limitation of Liability',
    body: [
      'Our services are provided on a best-efforts basis. We do not guarantee specific grades, marks or academic outcomes, as these depend on your own work and your institution’s assessment. To the maximum extent permitted by law, we are not liable for any indirect or consequential losses arising from the use of our services.',
    ],
  },
  {
    heading: 'Confidentiality',
    body: [
      'We treat your information and work with strict confidentiality, as described in our Privacy Policy.',
    ],
  },
  {
    heading: 'Changes to These Terms',
    body: [
      'We may update these Terms from time to time. Continued use of our services after changes are posted constitutes acceptance of the revised Terms.',
    ],
  },
  {
    heading: 'Contact',
    body: [
      `For any questions about these Terms, please contact us at ${site.email}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms of Service"
      updated="1 June 2026"
      intro={`Please read these terms carefully before using ${site.name}'s website and services.`}
      sections={sections}
      breadcrumb={[{ label: 'Terms of Service' }]}
    />
  );
}
