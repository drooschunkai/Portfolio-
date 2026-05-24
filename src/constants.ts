import { Profile, Project, BlogPost, Skill, Experience, Education } from './types';

export const DEFAULT_PROFILE: Profile = {
  id: 'profile-1',
  name: 'Alex Rivera',
  title: 'Senior Full Stack Engineer',
  bio: 'Crafting responsive, secure, and accessible cloud-scale web applications. Specializing in TypeScript, React, Node.js, and modern system architectures.',
  long_bio: 'With over 6 years of professional experience across fast-paced startups and enterprises, I focus on building software that balances technical excellence with dynamic user experience. I am passionate about performance optimization, micro-frontends, clean UI layouts, and standard database designs. When I’m not coding, I write technical articles, contribute to open-source tools, or hike in the Pacific Northwest.',
  location: 'Seattle, WA',
  email: 'alex.rivera@dev.io',
  github_url: 'https://github.com',
  linkedin_url: 'https://linkedin.com',
  twitter_url: 'https://twitter.com',
  resume_url: '#'
};

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: 'project-1',
    title: 'Acme Sync Dashboard',
    description: 'A real-time analytics panel displaying transactional throughput and cloud resource utilization charts.',
    long_description: 'An enterprise-scale data dashboard integrated with real-time sockets, built to process over 10,000 requests per minute. Implements customizable widget layouts, dynamic time-series charts using D3/Recharts, secure role-based access control, and comprehensive reporting exports.',
    image_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    live_url: 'https://example.com',
    github_url: 'https://github.com',
    tags: ['React', 'TypeScript', 'Tailwind', 'Recharts', 'WebSockets'],
    featured: true,
    display_order: 1
  },
  {
    id: 'project-2',
    title: 'Aura Commerce Platform',
    description: 'An ultra-fast client-side headless storefront with Stripe checkout and static-site generation.',
    long_description: 'A lightning-fast e-commerce engine designed with serverless functions and dynamic incremental builds. Features full product listing grids, visual shopping cart state management, elastic cross-catalog instant search, and highly secure Stripe billing checkout lanes.',
    image_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    live_url: 'https://example.com',
    github_url: 'https://github.com',
    tags: ['React', 'Vite', 'Tailwind', 'Stripe', 'Context API'],
    featured: true,
    display_order: 2
  },
  {
    id: 'project-3',
    title: 'Scribe Markdown Editor',
    description: 'A minimal, keyboard-driven markdown planner and editor featuring real-time collaborative side-by-side splits.',
    long_description: 'Scribe is a rich editing workspace designed for writers. It offers auto-saving local history buffers, syntax highlighting, full tree view files, outline table of contents navigation, and seamless slide export configurations.',
    image_url: 'https://images.unsplash.com/photo-1542435503-956c469947f6?auto=format&fit=crop&q=80&w=800',
    live_url: 'https://example.com',
    github_url: 'https://github.com',
    tags: ['TypeScript', 'React', 'Local Storage', 'Markdown'],
    featured: false,
    display_order: 3
  }
];

export const DEFAULT_BLOGS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'Optimizing React Rendering at Scale',
    brief: 'Exploring performance audit strategies, memoization techniques, and how to eliminate redundant virtual DOM adjustments.',
    content: `## Introduction to Render Optimization

React's virtual DOM reconciliation is remarkably fast, but as web applications grow, excessive and unnecessary renders can accumulate, creating visible input latency and slow page interactions.

### The Source of rendering friction
Every time a component updates state, its hook tree is evaluated and all children are re-rendered recursively by default. This behavior can create noticeable lag on massive lists or complex dashboard graphics.

### 1. Pinpointing Redundant Updates with React Profiler
Utilize the Chrome React DevTools Profiler in "Record" mode. Filter for "Why Did This Render" warnings to locate:
- Unstable object references passed as props.
- Inline handler declarations recreating functions on every render cycles.
- React context triggers pushing updates to passive elements.

### 2. Standard Performance Solutions
A few steps to mitigate these performance spikes:
* **State Colocation**: Shift active state as close to the consuming element as possible. If only an inputs state matters locally, avoid mounting it inside parent states.
* **Component Memoization**: Wrap heavy canvas elements or data charts in \`React.memo\` to avoid evaluations when parameters haven't altered.
* **Stable Callbacks**: Leverage \`useCallback\` and \`useMemo\` strategically to prevent regenerating standard reference variables during state cycles.

\`\`\`typescript
// Stabilizing function reference to prevent child render triggers
const handleSelect = useCallback((id: string) => {
  setSelectedId(id);
}, [setSelectedId]);
\`\`\`

### Summary
Optimization is an iterative process. Avoid premature memoization, measure repeatedly, and strive to keep your coordinate trees modular and light.`,
    cover_image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
    tags: ['React', 'Performance', 'TypeScript'],
    published_at: '2026-04-12'
  },
  {
    id: 'blog-2',
    title: 'Building Resilient Fallback Architectures',
    brief: 'A deeper look into developing client-first systems that function seamlessly offline or in unconfigured server conditions.',
    content: `## Designing Offline & Unconfigured Resilience

Modern web apps should deliver a complete core experience even when external databases are loading, rate-limited, or entirely unconfigured in localized environments.

### The Philosophy of Graceful Degradation
Apps should never greet a visitor with a blank screen or a strict traceback error because an API credential is still initializing. Fallbacks shouldn't look like empty templates; they must be full, rich static environments populated with dynamic client-side buffers.

### Implementing Transparent Provider Fallbacks
An abstraction layer is critical to achieve this:

1. **State Interface Abstraction**: Querying algorithms must target a single interface, whether fetching from Supabase, Firebase, or a LocalStorage array.
2. **Dynamic Detection**: Check for key requirements on startup (existence of variables, ping endpoints).
3. **Resilient Local Buffering**: Read default schemas from static files; if the user makes modifications in unconfigured mode, persist those adjustments into \`localStorage\` to maintain authentic interactivity.

By leveraging client-side caching schemas, you guarantee a functional layout that leaves stellar first impressions on prospective clients.`,
    cover_image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
    tags: ['Architecture', 'Database', 'LocalStorage'],
    published_at: '2026-05-18'
  }
];

export const DEFAULT_SKILLS: Skill[] = [
  { id: 'skill-1', name: 'React / Next.js', category: 'Frontend', proficiency: 95 },
  { id: 'skill-2', name: 'TypeScript', category: 'Frontend', proficiency: 98 },
  { id: 'skill-3', name: 'Tailwind CSS', category: 'Frontend', proficiency: 92 },
  { id: 'skill-4', name: 'Node.js / Express', category: 'Backend', proficiency: 88 },
  { id: 'skill-5', name: 'PostgreSQL & SQL', category: 'Backend', proficiency: 82 },
  { id: 'skill-6', name: 'Docker', category: 'DevOps & Cloud', proficiency: 75 },
  { id: 'skill-7', name: 'WS / AWS Services', category: 'DevOps & Cloud', proficiency: 70 },
  { id: 'skill-8', name: 'Git & GitHub Workflows', category: 'Tools & Methods', proficiency: 90 },
  { id: 'skill-9', name: 'Jest / Testing Library', category: 'Tools & Methods', proficiency: 85 }
];

export const DEFAULT_EXPERIENCES: Experience[] = [
  {
    id: 'exp-1',
    role: 'Senior Full Stack Engineer',
    company: 'Fintech Spark',
    company_url: 'https://example.com',
    location: 'Seattle, WA',
    start_date: '2023-11',
    end_date: 'Present',
    bullets: [
      'Engineered an enterprise trading dashboard handling millions of microtransactions weekly, improving rendering times by 40%.',
      'Orchestrated migration of legacy monolith to dynamic micro-frontend services utilizing React, TypeScript, and serverless edge functions.',
      'Mentored high-performing team of 5 developers and set rigorous testing standards, raising product test coverage from 60% to 92%.'
    ]
  },
  {
    id: 'exp-2',
    role: 'Software Engineer II',
    company: 'Nexus Creative Lab',
    company_url: 'https://example.com',
    location: 'San Francisco, CA',
    start_date: '2021-04',
    end_date: '2023-10',
    bullets: [
      'Developed and maintained multi-tenant client interfaces generating substantial monthly subscription and commerce checkout volume.',
      'Designed lightning-fast headless Shopify search integration, compressing average server latency down to 45ms.',
      'Optimized layout metrics to consistently deliver perfect 100/100 Lighthouse performance and accessibility scores across mobile and wide viewports.'
    ]
  }
];

export const DEFAULT_EDUCATIONS: Education[] = [
  {
    id: 'edu-1',
    degree: 'B.S. in Computer Science',
    institution: 'University of Washington',
    location: 'Seattle, WA',
    start_date: '2016-09',
    end_date: '2020-06'
  }
];
