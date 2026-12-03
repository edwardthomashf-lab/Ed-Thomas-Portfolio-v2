import type { ImageMetadata } from 'astro';
import ford from '../assets/work/ford.jpg';
import hookAndFlanker from '../assets/work/hook-and-flanker.jpg';
import goodGoing from '../assets/work/good-going.jpg';
import stayingConnected from '../assets/work/staying-connected.jpg';
import internalTooling from '../assets/work/internal-tooling.jpg';

export interface Project {
  /** Stable id: used for the dialog id and the view-transition name. */
  id: string;
  title: string;
  /** Who the work is for. Client names are deliberately not shown. */
  kind: 'Employer' | 'Client' | 'Internal';
  type: string;
  year: string;
  role: string;
  /** One line for the index card. */
  line: string;
  /** Two or three sentences for the overlay. */
  summary: string;
  results?: string;
  stack: string[];
  /** Internal work has no public site, so no link. */
  url?: string;
  displayUrl?: string;
  image: ImageMetadata;
  alt: string;
  /** For internal work: each tool and what it does. */
  tools?: { name: string; summary: string }[];
  /** Text mode replaces the screenshot with the project's own brand colours. */
  brand: { bg: string; fg: string };
}

export const projects: Project[] = [
  {
    id: 'ford',
    title: 'Ford Europe',
    kind: 'Employer',
    type: 'Design system',
    year: '2024–2026',
    role: 'Library owner',
    line: 'The shared React & AEM components behind Ford’s European sites.',
    summary:
      'The shared design layer behind Ford’s European homepage and nameplate sites: around thirty reusable React and AEM components across three library repositories, themed through a Figma-to-CDN token pipeline. I owned the libraries and reviewed every React change that landed in them.',
    results: 'Accessibility scores observed rising from ~60–70 to ~90–100.',
    stack: ['React', 'TypeScript', 'SCSS', 'AEM', 'Design tokens', 'Storybook', 'Jest', 'axe-core'],
    url: 'https://www.ford.co.uk/',
    displayUrl: 'ford.co.uk',
    image: ford,
    alt: 'The Ford Puma Gen-E page on ford.co.uk, built on the shared component library.',
    brand: { bg: '#00142e', fg: '#9bc5f9' },
  },
  {
    id: 'hook-and-flanker',
    title: 'Hook & Flanker',
    kind: 'Client',
    type: 'Commerce platform',
    year: '2025–Now',
    role: 'Design & build, ongoing',
    line: 'Rugby apparel storefront, teamwear configurator and dashboard.',
    summary:
      'A rugby apparel brand that had outgrown Shopify and Squarespace. I designed and built the replacement end to end: storefront, a custom teamwear configurator, checkout, and the operations dashboard the business runs on. First sales landed within three weeks of starting.',
    results: 'Client-reported: +131% click-through, 3.9% conversion, ~85% lower platform costs.',
    stack: ['TypeScript', 'Vite', 'SCSS', 'Netlify Functions', 'Stripe', 'Resend', 'Vitest', 'GitHub Actions'],
    url: 'https://hookandflanker.com/',
    displayUrl: 'hookandflanker.com',
    image: hookAndFlanker,
    alt: 'The Hook & Flanker homepage, introducing the Nations Collection.',
    brand: { bg: '#0b541b', fg: '#dcbf6a' }, // Pitch green, Team Shop gold (lifted for contrast)
  },
  {
    id: 'good-going',
    title: 'Good Going',
    kind: 'Client',
    type: 'Brand storefront',
    year: '2026',
    role: 'Design & build',
    line: 'A running brand for every pace, with a tokenised storefront.',
    summary:
      'A UK running brand for everyday runners: “Every pace counts.” A storefront driven by its own colour-token system, with shop, product and checkout flows, built as the first site on a reusable client-site pattern that shares one operations dashboard.',
    stack: ['JavaScript', 'CSS design tokens', 'Netlify Functions', 'Netlify Blobs', 'Stripe', 'axe-core', 'Web Vitals'],
    url: 'https://goodgoing.uk/',
    displayUrl: 'goodgoing.uk',
    image: goodGoing,
    alt: 'The Good Going homepage: “At your pace. Still counts.” beside illustrated running T-shirts.',
    brand: { bg: '#8c4f3f', fg: '#e9e9e6' }, // Burnt Umber, Cloud
  },
  {
    id: 'staying-connected',
    title: 'Staying Connected',
    kind: 'Client',
    type: 'Service platform',
    year: '2026',
    role: 'Design & build',
    line: 'Scheduled companionship calls, arranged around the person.',
    summary:
      'A telephone companionship service: regular, friendly calls arranged around the person receiving them, with family able to refer and help manage an account. Sign-up, scheduling, billing and email, designed to stay calm and readable for older users.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Clerk', 'Drizzle', 'Postgres', 'Stripe', 'Playwright'],
    url: 'https://www.staying-connected.co.uk/',
    displayUrl: 'staying-connected.co.uk',
    image: stayingConnected,
    alt: 'The Staying Connected homepage: “A friendly phone call, at a time that suits you.”',
    brand: { bg: '#022344', fg: '#f4b98a' },
  },
  {
    id: 'internal-tooling',
    title: 'Internal tooling',
    kind: 'Internal',
    type: 'Developer tools',
    year: '2024–2026',
    role: 'Designed, built and maintained',
    line: 'Bespoke tools built for the team, in place of more licences.',
    summary:
      'I think a big part of software development’s future is developers building their own tools for the business they work in. A team knows its workflow better than any vendor, and AI-assisted development has made small, focused tools cheap to build. One built around how the team actually works can do the job of several paid licences that each cover only part of it. Alpaca and the SDLC pipeline are two I built for Ford’s frontend team. Both are internal to Ford, so there’s nothing public to link to.',
    results: 'Team estimate: simple tickets reached QA in about an hour instead of about a day.',
    tools: [
      {
        name: 'Alpaca',
        summary:
          'Accessibility as a tracked number, without paying for a commercial reporting product. A web app and Chrome extension on top of the free axe-core engine that keeps a baseline for each page, graphs the trend and traces every failure back to the component that caused it. For simple fixes it opens the branch, pull request and ticket. A person always reviews and merges.',
      },
      {
        name: 'SDLC pipeline',
        summary:
          'One guided workflow in place of checks scattered across separate tools. It runs in the browser, built on OpenCode, and takes a developer through standards review, SonarQube, Cycode security checks, code review and an accessibility baseline at their own pace. The rules and agent definitions live in the repository, so they’re reviewed like code.',
      },
    ],
    stack: ['TypeScript', 'Node.js', 'Express', 'axe-core', 'Chrome extensions', 'OpenCode', 'Jira REST API', 'SonarQube', 'Cycode'],
    image: internalTooling,
    alt: 'The SDLC pipeline’s ticket view, with Alpaca’s accessibility overview in front: a score out of 100, issues by severity and component, and the score over time. Page and component names are hidden.',
    brand: { bg: '#1c2024', fg: '#d6e2cf' },
  },
];
