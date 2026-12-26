export const PANEL_URL = 'https://dash.morgy.host';

export const PANEL_LINKS = {
  dashboard: PANEL_URL,
  login: `${PANEL_URL}/login`,
  register: `${PANEL_URL}/register`,
  store: `${PANEL_URL}/panel?routeName=panel_store`,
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
    href: `${PANEL_URL}/panel?routeName=panel_store_product&id=1`,
    specs: {
      ram: '128 MB',
      cpu: '0.1 vCPU',
      storage: '256 MB NVMe',
      bandwidth: 'Fair use',
    },
    features: [
      '24/7 online container (best-effort)',
      'Free 3-day check-in renewal (1 per account)',
      '12 pre-installed runtimes (Node.js, Python, Java & more)',
      'Web console, file manager & SFTP access',
      '1 backup slot & Discord support',
    ],
  },
  {
    id: 'starter',
    name: 'Starter',
    price: '$1',
    period: '/month',
    description: 'Entry paid plan at 512 MB RAM, 1 GB NVMe, and 0.2 vCPU for always-on personal and small server bots.',
    ctaLabel: 'Deploy Starter',
    href: `${PANEL_URL}/panel?routeName=panel_store_product&id=2`,
    specs: {
      ram: '512 MB',
      cpu: '0.2 vCPU',
      storage: '1 GB NVMe',
      bandwidth: 'Fair use',
    },
    features: [
      '30-day prepaid cycle (no 3-day check-in)',
      '1× per-dollar paid allocation',
      '12 pre-installed runtimes & 1 backup slot',
      'Web console, file manager & SFTP access',
      'DDoS protection & automatic crash restarts',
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
    href: `${PANEL_URL}/panel?routeName=panel_store_product&id=3`,
    specs: {
      ram: '2 GB',
      cpu: '0.8 vCPU',
      storage: '4 GB NVMe',
      bandwidth: 'Fair use',
    },
    features: [
      'Everything in Starter',
      '4× per-dollar paid allocation',
      'DDoS protection & automatic crash restarts',
      'Stripe wallet billing with optional auto-renewal',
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
    href: `${PANEL_URL}/panel?routeName=panel_store_product&id=4`,
    specs: {
      ram: '6 GB',
      cpu: '2.4 vCPU',
      storage: '12 GB NVMe',
      bandwidth: 'Fair use',
    },
    features: [
      'Everything in Basic',
      '12× per-dollar paid allocation',
      'High-capacity headroom for larger bots & shards',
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
    description: 'Upload your project files or archives via the web file manager or SFTP directly inside the control panel.',
  },
  {
    number: '03',
    title: 'Deploy and keep it running',
    description: 'Hit start and monitor live console logs while automatic crash restarts and DDoS protection help keep your bot online.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What uptime can I expect for my Discord bot?',
    answer:
      'All bots run on our EU NVMe infrastructure in France with automated health checks and crash recovery. Hosting is provided on a best-effort basis with no formal uptime SLA.',
  },
  {
    question: 'Which programming languages and runtimes are supported?',
    answer:
      'We provide 12 pre-configured runtimes out of the box: Node.js (discord.js, Eris, Nodemon), Python (discord.py, py-cord, nextcord), Java (JDA, Javacord), TypeScript, Go, Rust, Bun, Deno, C# (.NET), Dart, Elixir, and Luvit.',
  },
  {
    question: 'How does the Free plan work?',
    answer:
      'The Free tier gives you a 128 MB RAM, 256 MB NVMe, 0.1 vCPU container with web console, file manager, SFTP, and 1 backup slot—no credit card required (limit 1 Free server per account/IP). Free servers stay active for 3 days at a time and can be renewed for free anytime from your dashboard to keep active bots online; inactive servers suspend automatically.',
  },
  {
    question: 'How do I deploy or update my bot?',
    answer:
      'Upload your project files or archives directly through the built-in web file manager (with archive extraction and URL import) or over SFTP inside dash.morgy.host, and manage startups, backups, and live logs from the web console.',
  },
  {
    question: 'What payment methods are accepted?',
    answer:
      'Top up your wallet balance securely via Stripe (card payments) and deploy paid plans starting at $1 for 30 days—scaling linearly at 512 MB RAM, 1 GB NVMe, and 0.2 vCPU per dollar. Optional auto-renewal renews from your wallet balance (no surprise card charges) and can be toggled off anytime in server settings. You can also earn bonus wallet credit via our optional AFK & Referral programs. See our Refund Policy for details (all sales final outside our 14-day EU/EEA/UK withdrawal policy).',
  },
  {
    question: 'Where can I get help if my bot runs into an issue?',
    answer:
      'Join our Discord community for peer and staff assistance, check our quickstart guide for runtime setup, or email support@morgy.host for account-specific help.',
  },
];
