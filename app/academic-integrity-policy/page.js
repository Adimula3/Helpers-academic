import LegalLayout from '@/components/LegalLayout';
import { buildMetadata } from '@/config/seo';
import { site } from '@/config/site';

export const metadata = buildMetadata({
  title: 'Academic Integrity Policy',
  description:
    'Helpers provides guidance, editing, proofreading, consultation and educational support. Read our commitment to academic integrity.',
  path: '/academic-integrity-policy',
});

const sections = [
  {
    heading: 'Our Commitment to Academic Integrity',
    body: [
      `${site.name} is an academic support consultancy. We are committed to upholding the highest standards of academic integrity in everything we do. Our purpose is to help students learn, develop their skills and produce their own authentic work.`,
      'We operate in the same spirit as a university writing centre, a study-skills service, or a private tutor supporting your learning, never replacing it.',
    ],
  },
  {
    heading: 'What We Provide',
    body: [
      'Our services are strictly limited to guidance, support and educational assistance, including:',
      {
        list: [
          'Research guidance and source-evaluation support',
          'Structural and planning feedback on your own drafts',
          'Proofreading for grammar, spelling and punctuation',
          'Editing for clarity, flow, tone and consistency',
          'Referencing and formatting assistance',
          'Academic coaching and study-skills mentoring',
          'Consultation on methodology and research design',
          'Model frameworks, outlines and learning materials',
        ],
      },
    ],
  },
  {
    heading: 'What We Do Not Provide',
    body: [
      'To protect your academic standing and uphold integrity, we do not:',
      {
        list: [
          'Produce completed work for you to submit as your own',
          'Guarantee specific grades, marks or outcomes',
          'Sit examinations or complete assessments on your behalf',
          'Encourage, enable or condone any form of academic misconduct',
        ],
      },
      'Any materials we provide are intended as guidance, reference and learning support to help you understand the subject and improve your own work.',
    ],
  },
  {
    heading: 'Your Responsibilities',
    body: [
      'As a student, you are responsible for ensuring that your use of our services complies with your institution’s academic-integrity and assessment policies. We strongly encourage you to:',
      {
        list: [
          'Familiarise yourself with your institution’s academic-conduct rules',
          'Use our guidance to inform and improve your own original work',
          'Cite and reference all sources appropriately',
          'Submit only work that genuinely represents your own effort and understanding',
        ],
      },
    ],
  },
  {
    heading: 'Plagiarism & Originality',
    body: [
      'We take plagiarism extremely seriously. Our editing and proofreading services preserve your authentic voice and never introduce content designed to be passed off as your own unaided work. When we provide examples or frameworks, they are for learning and illustration only.',
    ],
  },
  {
    heading: 'Why This Matters',
    body: [
      'Academic integrity protects the value of your qualification and your reputation. By focusing on guidance and skills development, we help you become a stronger, more confident and more independent learner outcomes that last far beyond any single assignment.',
    ],
  },
  {
    heading: 'Questions',
    body: [
      `If you have any questions about how our services align with your institution’s policies, please contact us at ${site.email}. We’re always happy to clarify how we can support you ethically.`,
    ],
  },
];

export default function AcademicIntegrityPage() {
  return (
    <LegalLayout
      title="Academic Integrity Policy"
      updated="1 June 2026"
      intro={`At ${site.name}, academic integrity is not an afterthought it is the foundation of our service. This policy explains exactly what we provide, what we do not, and how we help you succeed the right way.`}
      sections={sections}
      breadcrumb={[{ label: 'Academic Integrity Policy' }]}
    />
  );
}
