// =============================================================
//  SERVICES CONFIGURATION  —  edit your service offerings here
// =============================================================
// `icon` matches a key in components/Icons.js. `slug` is used as
// the anchor id on the Services page (e.g. /services#dissertation-support).

export const services = [
  {
    slug: 'assignment-guidance',
    icon: 'pencil',
    title: 'Assignment Guidance',
    short:
      'Structured guidance to help you plan, research and approach assignments with confidence.',
    long: 'Our academic mentors help you break down assignment briefs, build a clear structure, and develop a credible argument. You receive frameworks, planning support and constructive feedback so you understand the “why” behind every step — not just the “what”.',
    points: [
      'Brief and marking-criteria interpretation',
      'Essay and assignment structure planning',
      'Argument development and critical-thinking guidance',
      'Source evaluation and note-taking support',
    ],
  },
  {
    slug: 'dissertation-support',
    icon: 'cap',
    title: 'Dissertation Support',
    short:
      'End-to-end assistance across every chapter of your dissertation or thesis journey.',
    long: 'From topic selection to final submission, our consultants support you chapter by chapter. We help you scope a researchable question, design a sound methodology, and present findings clearly — all while you remain firmly in the driving seat of your own work.',
    points: [
      'Topic refinement and research questions',
      'Methodology and research-design guidance',
      'Chapter-by-chapter structural feedback',
      'Data presentation and discussion support',
    ],
  },
  {
    slug: 'research-proposal-support',
    icon: 'compass',
    title: 'Research Proposal Assistance',
    short:
      'Craft a compelling, well-scoped proposal that earns supervisor approval.',
    long: 'A strong proposal sets the tone for your entire project. We help you articulate aims and objectives, justify your approach, and demonstrate the significance of your study so reviewers see a clear, feasible and original contribution.',
    points: [
      'Aims, objectives and rationale',
      'Justification of research methods',
      'Timeline and feasibility planning',
      'Significance and contribution framing',
    ],
  },
  {
    slug: 'literature-review-assistance',
    icon: 'books',
    title: 'Literature Review Support',
    short:
      'Map the scholarly landscape and position your work within current research.',
    long: 'We guide you in locating, evaluating and synthesising relevant literature. Learn how to identify themes, debates and gaps, and build a critical narrative that frames your research questions with academic authority.',
    points: [
      'Systematic search strategies',
      'Critical appraisal of sources',
      'Thematic synthesis and gap analysis',
      'Conceptual and theoretical framing',
    ],
  },
  {
    slug: 'proofreading-editing',
    icon: 'check-doc',
    title: 'Proofreading & Editing',
    short:
      'Polish your writing for clarity, accuracy and a professional academic tone.',
    long: 'Our editors refine grammar, spelling, punctuation, flow and consistency without altering your authentic voice or argument. We highlight areas for improvement so the final piece reads clearly and meets academic standards.',
    points: [
      'Grammar, spelling and punctuation',
      'Sentence flow and readability',
      'Consistency, tone and style',
      'Formatting and presentation checks',
    ],
  },
  {
    slug: 'referencing-support',
    icon: 'quote',
    title: 'Referencing & Formatting',
    short:
      'Get citations and formatting right across Harvard, APA, MLA, OSCOLA and more.',
    long: 'Referencing should never cost you marks. We help you cite sources accurately, build reference lists, and format documents to your institution’s exact requirements — across every major referencing style.',
    points: [
      'In-text citations and reference lists',
      'Harvard, APA, MLA, OSCOLA, IEEE, Vancouver',
      'Bibliography and footnote formatting',
      'Document and template formatting',
    ],
  },
  {
    slug: 'academic-research-support',
    icon: 'search',
    title: 'Academic Research Support',
    short:
      'Find, evaluate and organise credible sources to strengthen your research.',
    long: 'We help you develop effective search strategies, evaluate the credibility of sources, and organise your findings. Build a robust evidence base and learn research skills that serve you across your studies.',
    points: [
      'Database and search-strategy guidance',
      'Source credibility and evaluation',
      'Reference management and organisation',
      'Evidence synthesis support',
    ],
  },
  {
    slug: 'report-writing-support',
    icon: 'layout',
    title: 'Report Structuring',
    short:
      'Structure technical, business and lab reports for clarity and impact.',
    long: 'Reports follow conventions that differ from essays. We help you organise sections logically — from executive summaries to recommendations — so your analysis is clear, professional and easy for examiners to follow.',
    points: [
      'Section and heading structure',
      'Executive summaries and abstracts',
      'Data, figures and tables presentation',
      'Conclusions and recommendations',
    ],
  },
  {
    slug: 'presentation-support',
    icon: 'present',
    title: 'Presentation Support',
    short:
      'Design clear, persuasive academic presentations and speaker guidance.',
    long: 'From slide structure to narrative flow, we help you communicate complex ideas with confidence. Learn how to design clean, engaging slides and deliver your key messages effectively to any academic audience.',
    points: [
      'Slide structure and visual hierarchy',
      'Narrative flow and key messaging',
      'Speaker notes and delivery guidance',
      'Design and accessibility best practice',
    ],
  },
];

export function getService(slug) {
  return services.find((s) => s.slug === slug);
}
