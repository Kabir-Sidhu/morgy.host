export const PANEL_URL = 'https://dash.morgy.host';

export const PANEL_LINKS = {
  dashboard: PANEL_URL,
  login: `${PANEL_URL}/login`,
  register: `${PANEL_URL}/register`,
  store: `${PANEL_URL}/store`,
} as const;

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  recommended?: boolean;
  ctaLabel: string;
  href: string;
  specs: {
    ram: string;
    cpu: string;
    storage: string;
    bandwidth: string;
  };
  features: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: 'Free',
    price: '$0',
    period: '/month',
    description: 'Lightweight container for testing prototypes, small utility bots, and learning Discord bot development.',
    ctaLabel: 'Start for Free',
    href: `${PANEL_URL}/panel/store/product?id=1`,
    specs: {
      ram: '128 MB DDR4',
      cpu: '0.1 vCPU',
      storage: '256 MB NVMe',
      bandwidth: 'Fair use',
    },
    features: [
      '24/7 online container (best-effort)',
      'Free 3-day check-in renewal (1 per account)',
      'Node.js, Python & Java support',
      'Web-based console & file manager',
      'EU node (France) & Discord support',
    ],
  },
  {
    id: 'starter',
    name: 'Starter',
    price: '$1',
    period: '/month',
    description: 'Entry paid plan at 512 MB RAM, 1 GB NVMe, and 0.2 vCPU for always-on personal and small server bots.',
    ctaLabel: 'Deploy Starter',
    href: `${PANEL_URL}/panel/store/product?id=2`,
    specs: {
      ram: '512 MB DDR4',
      cpu: '0.2 vCPU',
      storage: '1 GB NVMe',
      bandwidth: 'Fair use',
    },
    features: [
      'Everything in Free',
      '1× per-dollar paid allocation',
      'DDoS protection & auto-restarts',
      'Stripe billing',
    ],
  },
  {
    id: 'basic',
    name: 'Basic',
    price: '$4',
    period: '/month',
    description: 'Scales linearly at 512 MB RAM, 1 GB NVMe, and 0.2 vCPU per dollar for active community bots.',
    recommended: true,
    ctaLabel: 'Deploy Basic',
    href: `${PANEL_URL}/panel/store/product?id=3`,
    specs: {
      ram: '2 GB DDR4',
      cpu: '0.8 vCPU',
      storage: '4 GB NVMe',
      bandwidth: 'Fair use',
    },
    features: [
      'Everything in Starter',
      '4× per-dollar paid allocation',
      'DDoS protection & auto-restarts',
      'Stripe billing',
      'Discord & email support',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '$12',
    period: '/month',
    description: 'Higher-capacity allocation at the same per-dollar rate for larger bots and heavier workloads.',
    ctaLabel: 'Deploy Premium',
    href: `${PANEL_URL}/panel/store/product?id=4`,
    specs: {
      ram: '6 GB DDR4',
      cpu: '2.4 vCPU',
      storage: '12 GB NVMe',
      bandwidth: 'Fair use',
    },
    features: [
      'Everything in Basic',
      '12× per-dollar paid allocation',
      'Priority uptime monitoring',
      'Priority Discord & email support',
    ],
  },
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    number: '01',
    title: 'Create an account',
    description: 'Sign in with Discord or Google on dash.morgy.host and pick a plan that fits your bot.',
  },
  {
    number: '02',
    title: 'Upload your bot',
    description: 'Upload your project files or archives directly through the web file manager in the control panel.',
  },
  {
    number: '03',
    title: 'Deploy and keep it running',
    description: 'Hit start and monitor live console logs while automatic restarts and DDoS protection help keep your bot online.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What uptime can I expect for my Discord bot?',
    answer:
      'All bots run on our EU NVMe node in France with automated health checks and crash recovery. Hosting is provided on a best-effort basis with no formal uptime SLA.',
  },
  {
    question: 'Which programming languages and runtimes are supported?',
    answer:
      'We natively support Node.js (discord.js, Eris), Python (discord.py, py-cord, nextcord), Java (JDA, Javacord), Go, Rust, TypeScript, and custom Dockerized environments.',
  },
  {
    question: 'How does the Free plan work?',
    answer:
      'The Free tier gives you a 128 MB RAM, 256 MB NVMe, 0.1 vCPU container with web console access—no credit card required (limit 1 Free server per account/IP). Free servers stay active for 3 days at a time and can be renewed for free anytime from your dashboard to keep active bots online; inactive servers suspend automatically.',
  },
  {
    question: 'How do I deploy or update my bot?',
    answer:
      'Upload your project files or archives directly through the web file manager inside dash.morgy.host and manage startups and logs from the web console.',
  },
  {
    question: 'What payment methods are accepted?',
    answer:
      'We accept payments via Stripe. Paid plans start immediately upon purchase and scale at 512 MB RAM, 1 GB NVMe, and 0.2 vCPU per dollar. You can cancel recurring plans anytime from your billing dashboard; see our Refund Policy (all sales final outside our 14-day EU/EEA/UK withdrawal policy).',
  },
  {
    question: 'Where can I get help if my bot runs into an issue?',
    answer:
      'Join our Discord community for peer and staff assistance, check our quickstart guide for runtime setup, or email support@morgy.host for account-specific help.',
  },
];
