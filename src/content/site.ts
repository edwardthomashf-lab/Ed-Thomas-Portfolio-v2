/**
 * Everything the page says about Edward lives here, so copy changes never
 * touch markup. Trimmed from the v1 portfolio's `src/content/*.ts`.
 */
export const site = {
  name: 'Edward Thomas',
  firstName: 'Edward',
  lastName: 'Thomas',
  title: 'Edward Thomas | Senior Frontend Engineer',
  description:
    'Senior Frontend Engineer focused on design systems, reusable React component libraries and accessible frontend applications. Based in Chelmsford, open to roles across London and Essex.',
  role: 'Senior Frontend Engineer',
  focus: 'Design systems & accessibility',
  tagline: 'I work on the layer other people build on top of.',
  lede:
    'Ten years at Ford, most recently owning the React component libraries behind its European sites. Outside work I design and build commerce platforms for small brands.',
  location: 'Chelmsford, UK',
  coordinates: '51.74° N, 0.47° E',
  timeZone: 'Europe/London',
  canonicalUrl: 'https://edwardthomas.dev',
  email: 'hello@edwardthomas.dev',
  githubUrl: 'https://github.com/edwardthomashf-lab',
  linkedinUrl: 'https://www.linkedin.com/in/edwardandrewthomas/',
  cvUrl: '/edward-thomas-cv.pdf',
  /** The name the CV saves under when downloaded. */
  cvFileName: 'EdwardThomas_SeniorSoftwareEngineer.pdf',
  folio: 'Folio ’26',
} as const;

/** The hero's facts row: four short label/value pairs. */
export const facts = [
  { label: 'Previously', value: 'Senior Frontend Software Developer, Ford Motor Company (2016–2026)' },
  { label: 'Focus', value: 'Design systems, React component libraries, WCAG 2.2' },
  { label: 'Based', value: 'Chelmsford, Essex. Hybrid across London & Essex' },
  { label: 'Status', value: 'Open to permanent, contract and freelance frontend work', live: true },
] as const;

export type CapabilityCategory = 'frontend' | 'systems' | 'quality' | 'delivery';

/** The filters above the capabilities marquee, in the order groups appear on each line. */
export const capabilityCategories: { id: CapabilityCategory; label: string }[] = [
  { id: 'frontend', label: 'Frontend' },
  { id: 'systems', label: 'Design systems' },
  { id: 'quality', label: 'Accessibility & quality' },
  { id: 'delivery', label: 'Delivery & AI' },
];

export interface Capability {
  name: string;
  cat: CapabilityCategory;
  tech?: boolean;
}

/**
 * Four marquee lines. Every line holds a small group from each category,
 * always in the same order, so selecting a category can slide each line to
 * put its group in the middle of the screen: all six matches visible at once.
 *
 * `tech` marks the actual technologies (languages, frameworks, tools), as
 * opposed to practices and standards; About counts them for its stats.
 */
export const capabilities: Capability[][] = [
  [
    { name: 'TypeScript', cat: 'frontend', tech: true },
    { name: 'React', cat: 'frontend', tech: true },
    { name: 'Design tokens', cat: 'systems' },
    { name: 'Figma', cat: 'systems', tech: true },
    { name: 'WCAG 2.2', cat: 'quality' },
    { name: 'Netlify', cat: 'delivery', tech: true },
  ],
  [
    { name: 'Next.js', cat: 'frontend', tech: true },
    { name: 'Component APIs', cat: 'systems' },
    { name: 'AEM', cat: 'systems', tech: true },
    { name: 'ARIA', cat: 'quality' },
    { name: 'Playwright', cat: 'quality', tech: true },
    { name: 'Stripe', cat: 'delivery', tech: true },
  ],
  [
    { name: 'Astro', cat: 'frontend', tech: true },
    { name: 'Storybook', cat: 'systems', tech: true },
    { name: 'axe-core', cat: 'quality', tech: true },
    { name: 'Jest & Vitest', cat: 'quality', tech: true },
    { name: 'CI/CD', cat: 'delivery' },
    { name: 'Jira', cat: 'delivery', tech: true },
  ],
  [
    { name: 'SCSS & modern CSS', cat: 'frontend', tech: true },
    { name: 'Web Components', cat: 'frontend', tech: true },
    { name: 'Theming', cat: 'systems' },
    { name: 'Visual regression', cat: 'quality' },
    { name: 'Node.js', cat: 'delivery', tech: true },
    { name: 'AI-assisted delivery', cat: 'delivery' },
  ],
];

/** A chip that sits inline in the About statement: a live, tiny artefact of the work. */
export type Chip = 'portrait' | 'component' | 'tokens' | 'check' | 'ford' | 'clients';
export type Segment = string | { chip: Chip };

export const about = {
  /**
   * One long sentence, inked in word by word as you scroll, with small
   * artefacts dropped in where the words name them (after Cristiana Araújo's
   * inline-image statement).
   */
  statement: [
    'I’m Edward',
    { chip: 'portrait' },
    ', a frontend engineer who builds the layer underneath the product: the components',
    { chip: 'component' },
    'other developers build with, the design tokens',
    { chip: 'tokens' },
    'that keep a brand consistent, and the checks',
    { chip: 'check' },
    'that keep it all accessible. Ten years at Ford,',
    { chip: 'ford' },
    'and now for clients',
    { chip: 'clients' },
    'who need the whole platform.',
  ] as Segment[],
  stats: [
    { value: 10, suffix: '+', label: 'Years at Ford, across four disciplines' },
    { value: 30, suffix: '+', label: 'Reusable React & AEM components in the library' },
    { value: 3, label: 'Shared library repositories I owned and reviewed' },
    { value: capabilities.flat().filter((c) => c.tech).length, label: 'Technologies worked with' },
  ],
  experienceNote: 'Ten years, four disciplines. First Class degree, earned through a degree apprenticeship.',
  experience: [
    {
      period: '2025–2026',
      role: 'Senior Frontend Software Developer',
      org: 'Ford Motor Company',
      line: 'Owned Ford Europe’s React component libraries',
      summary:
        'Owned the React libraries behind Ford’s European sites and signed off every React change. Championed tokenisation across teams and mentored two apprentices.',
      tech: ['React', 'TypeScript', 'SCSS', 'AEM', 'Design tokens', 'Storybook'],
    },
    {
      period: '2024–2025',
      role: 'Frontend Software Developer',
      org: 'Ford Motor Company',
      line: 'Theming, the token pipeline and three internal tools',
      summary:
        'Built the SCSS theming architecture, the Figma-to-CDN token pipeline, and three tools the team uses daily: Alpaca, SnapShot and the SDLC pipeline.',
      tech: ['TypeScript', 'AEM', 'Jest', 'axe-core', 'Visual regression'],
    },
    {
      period: '2020–2023',
      role: 'Project Manager / IT Lead',
      org: 'Ford Motor Company',
      line: 'IT delivery across the vehicle test labs',
      summary:
        'Ran IT and infrastructure delivery across the vehicle test labs, including a building management rollout across sixteen sub-plants.',
      tech: ['Delivery', 'Infrastructure', 'Stakeholders'],
    },
    {
      period: '2018–2020',
      role: 'Backend Java Developer',
      org: 'Ford Motor Company',
      line: 'Production Java, and a First Class degree',
      summary:
        'Production Java and campaign automation: why I can read the platform from the API in, not just the component out.',
      tech: ['Java', 'Spring', 'SQL'],
    },
    {
      period: '2016–2018',
      role: 'Operations Analyst',
      org: 'Ford Motor Company',
      line: 'Joined at eighteen, on a degree apprenticeship',
      summary: 'Operations analysis and reporting: a first look at how the business actually runs.',
      tech: ['Analysis', 'Reporting'],
    },
  ],
  principles: [
    'Quality is an engineering problem, not a QA stage.',
    'Write the decision down before writing the code.',
    'Agents assist. People approve.',
    'Leave the layer easier to build on than you found it.',
  ],
  capabilities,
};

export const contact = {
  heading: 'Let’s talk.',
  line: 'A role, a project, or a conversation about the work.',
} as const;
