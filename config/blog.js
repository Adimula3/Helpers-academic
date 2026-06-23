// =============================================================
//  BLOG ARTICLES  —  edit your articles here
// =============================================================
// Each article has a `slug` (used in the URL: /blog/[slug]),
// metadata, and `content` as an array of blocks. Supported block
// types: 'h2', 'h3', 'p', 'ul' (items[]), 'ol' (items[]), 'quote',
// and 'callout'.

export const articles = [
  {
    slug: 'how-to-structure-an-assignment',
    title: 'How to Structure an Assignment: A Step-by-Step Guide',
    excerpt:
      'A clear, repeatable framework for planning and structuring any academic assignment — from interpreting the brief to a polished conclusion.',
    category: 'Study Skills',
    readTime: '7 min read',
    date: '2026-05-18',
    author: 'The Helpers Team',
    cover: 'from-brand-500 to-brand-700',
    content: [
      {
        type: 'p',
        text: 'A strong structure is the difference between an assignment that merely answers the question and one that argues a clear, persuasive case. The good news is that structure is a skill you can learn. This guide walks you through a repeatable framework you can apply to almost any assignment.',
      },
      { type: 'h2', text: '1. Decode the brief before you write a word' },
      {
        type: 'p',
        text: 'Every assignment begins with the brief. Read it slowly and underline the command words — “analyse”, “evaluate”, “compare”, “discuss”. These tell you what kind of thinking is expected. “Describe” asks for explanation; “critically evaluate” asks for judgement supported by evidence.',
      },
      {
        type: 'ul',
        items: [
          'Identify the command words and what they demand.',
          'Note the word count and weighting of each section.',
          'Check the marking criteria — this is your blueprint.',
          'Clarify the referencing style required.',
        ],
      },
      { type: 'h2', text: '2. Plan before you draft' },
      {
        type: 'p',
        text: 'Resist the urge to start writing immediately. A short plan saves hours later. Map out your main argument in a single sentence, then list the three to five points that support it. Each point will become a paragraph or section.',
      },
      {
        type: 'callout',
        text: 'Tip: Write your thesis statement first. If you cannot summarise your argument in one sentence, your structure is not yet clear enough.',
      },
      { type: 'h2', text: '3. Build the classic structure' },
      {
        type: 'p',
        text: 'Most academic assignments follow a familiar shape. Use it as scaffolding, not a straitjacket:',
      },
      {
        type: 'ol',
        items: [
          'Introduction — set out the context, your argument, and how you will approach the question.',
          'Body — one clear idea per paragraph, each supported by evidence and analysis.',
          'Conclusion — synthesise your argument and answer the question directly. No new evidence here.',
        ],
      },
      { type: 'h3', text: 'The PEEL paragraph' },
      {
        type: 'p',
        text: 'Within the body, the PEEL structure keeps paragraphs focused: Point (state your idea), Evidence (cite a source), Explanation (analyse what it means), and Link (connect back to your argument).',
      },
      { type: 'h2', text: '4. Edit for structure, then for words' },
      {
        type: 'p',
        text: 'When you revise, check the architecture first. Does each paragraph earn its place? Does the argument flow logically? Only once the structure is sound should you polish the sentences. Reading your work aloud is a powerful way to catch awkward transitions.',
      },
      {
        type: 'p',
        text: 'If you would like a second pair of eyes, our proofreading and editing service offers structural feedback that helps you see your work the way an examiner does — while keeping it firmly your own.',
      },
    ],
  },
  {
    slug: 'harvard-referencing-guide',
    title: 'The Complete Harvard Referencing Guide for Students',
    excerpt:
      'Master Harvard referencing with clear examples for books, journals, websites and more — plus the common mistakes that cost easy marks.',
    category: 'Referencing',
    readTime: '8 min read',
    date: '2026-04-29',
    author: 'The Helpers Team',
    cover: 'from-gold-400 to-gold-600',
    content: [
      {
        type: 'p',
        text: 'Harvard referencing is one of the most widely used citation styles in the world — and one of the most common places students lose marks. This guide covers the essentials so you can reference accurately and consistently.',
      },
      { type: 'h2', text: 'How Harvard referencing works' },
      {
        type: 'p',
        text: 'Harvard is an author–date system. You cite the author’s surname and year of publication in the body of your text, and provide a full reference in an alphabetical reference list at the end.',
      },
      { type: 'h3', text: 'In-text citations' },
      {
        type: 'ul',
        items: [
          'Paraphrase: (Smith, 2021).',
          'Direct quote with page number: (Smith, 2021, p. 14).',
          'Two authors: (Smith and Jones, 2021).',
          'Three or more authors: (Smith et al., 2021).',
        ],
      },
      { type: 'h2', text: 'Reference list examples' },
      { type: 'h3', text: 'Book' },
      {
        type: 'quote',
        text: 'Smith, J. (2021) The art of academic writing. 2nd edn. London: Academic Press.',
      },
      { type: 'h3', text: 'Journal article' },
      {
        type: 'quote',
        text: 'Jones, A. (2020) ‘Structuring the literature review’, Journal of Higher Education, 15(3), pp. 45–62.',
      },
      { type: 'h3', text: 'Website' },
      {
        type: 'quote',
        text: 'Helpers (2026) How to structure an assignment. Available at: https://helpers-academic.com/blog (Accessed: 18 May 2026).',
      },
      { type: 'h2', text: 'Common mistakes to avoid' },
      {
        type: 'ol',
        items: [
          'Inconsistent formatting between in-text citations and the reference list.',
          'Forgetting page numbers for direct quotations.',
          'Listing references in the wrong order — the list must be alphabetical by surname.',
          'Mixing Harvard with other styles within the same document.',
        ],
      },
      {
        type: 'callout',
        text: 'Remember: small institutions often have their own Harvard variant. Always check your university’s specific referencing handbook.',
      },
      {
        type: 'p',
        text: 'If referencing feels overwhelming, our referencing support service can check your citations and reference list, and show you the rules so you can apply them confidently next time.',
      },
    ],
  },
  {
    slug: 'dissertation-proposal-tips',
    title: '7 Tips for Writing a Dissertation Proposal That Gets Approved',
    excerpt:
      'Your proposal sets the tone for your entire dissertation. Here are seven practical tips to scope a researchable, fundable, approvable project.',
    category: 'Dissertation',
    readTime: '9 min read',
    date: '2026-04-10',
    author: 'The Helpers Team',
    cover: 'from-sage-500 to-sage-700',
    content: [
      {
        type: 'p',
        text: 'A dissertation proposal is a pitch. You are convincing your supervisor that your project is original, feasible and worth pursuing. Get it right and the rest of your dissertation has a clear foundation. Here are seven tips to help you do exactly that.',
      },
      { type: 'h2', text: '1. Start with a researchable question' },
      {
        type: 'p',
        text: 'The single biggest reason proposals are sent back is a question that is too broad. “The effects of social media” is a topic, not a question. “How does daily Instagram use relate to academic procrastination among UK undergraduates?” is researchable — it is specific, measurable and bounded.',
      },
      { type: 'h2', text: '2. Justify why it matters' },
      {
        type: 'p',
        text: 'Reviewers want to see the gap your work fills. Briefly summarise what is already known, then show where the conversation stops — and how your study moves it forward.',
      },
      { type: 'h2', text: '3. Choose methods you can defend' },
      {
        type: 'p',
        text: 'Your methodology should flow naturally from your question. Qualitative, quantitative or mixed — what matters is that your approach can actually answer what you are asking, and that you can justify your choice.',
      },
      {
        type: 'callout',
        text: 'A good test: for every methodological choice, you should be able to answer “why this and not the alternative?”',
      },
      { type: 'h2', text: '4. Be realistic about scope' },
      {
        type: 'p',
        text: 'Ambition is good; over-ambition sinks dissertations. Map your timeline honestly against the months you have. It is better to answer a narrow question thoroughly than a broad one superficially.',
      },
      { type: 'h2', text: '5. Address ethics early' },
      {
        type: 'p',
        text: 'If your research involves people, data or sensitive topics, anticipate the ethical considerations now. Reviewers look for awareness of consent, confidentiality and risk.',
      },
      { type: 'h2', text: '6. Write a clear structure' },
      {
        type: 'ul',
        items: [
          'Working title and research question',
          'Background and rationale',
          'Aims and objectives',
          'Brief literature context',
          'Proposed methodology',
          'Timeline and ethical considerations',
        ],
      },
      { type: 'h2', text: '7. Get feedback before you submit' },
      {
        type: 'p',
        text: 'A fresh perspective catches gaps you cannot see. Our research proposal assistance helps you refine your question, strengthen your rationale and present a proposal your supervisor can confidently approve — with the thinking and writing remaining your own.',
      },
    ],
  },
];

export function getArticle(slug) {
  return articles.find((a) => a.slug === slug);
}
