export const PANEL_URL = 'https://dash.morgy.host';

export const PANEL_LINKS = {
  dashboard: PANEL_URL,
  login: `${PANEL_URL}/login`,
  register: `${PANEL_URL}/register`,
  store: `${PANEL_URL}/panel?routeName=panel_store`,
} as const;

export const DISCORD_URL = 'https://discord.gg/62C8nQWu62';
export const SUPPORT_EMAIL = 'support@morgy.host';

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  description: string;
  recommended?: boolean;
  ctaLabel: string;
  href: string;
  ramMb: number;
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
  links?: { label: string; href: string }[];
}

export interface StepItem {
  title: string;
  description: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: 'Free',
    price: '$0',
    description: 'For prototypes, small utility bots and learning.',
    ctaLabel: 'Start free',
    href: `${PANEL_URL}/panel?routeName=panel_store_product&id=1`,
    ramMb: 128,
    specs: { ram: '128 MB', cpu: '0.1 vCPU', storage: '256 MB SSD', bandwidth: 'Fair use' },
    features: [
      '24/7 container, best effort',
      'Free renewal every 3 days, 1 server per account',
      'All 12 runtimes',
      'Web console, file manager and SFTP',
      '1 backup slot',
      'Discord support',
    ],
  },
  {
    id: 'starter',
    name: 'Starter',
    price: '$1',
    description: 'For personal bots and small servers.',
    ctaLabel: 'Choose Starter',
    href: `${PANEL_URL}/panel?routeName=panel_store_product&id=2`,
    ramMb: 512,
    specs: { ram: '512 MB', cpu: '0.2 vCPU', storage: '1 GB SSD', bandwidth: 'Fair use' },
    features: [
      '30 days prepaid, no 3-day check-in',
      'All 12 runtimes',
      'Web console, file manager and SFTP',
      '1 backup slot',
      'DDoS protection',
      'Automatic crash restarts',
    ],
  },
  {
    id: 'basic',
    name: 'Basic',
    price: '$4',
    description: 'For active community bots.',
    recommended: true,
    ctaLabel: 'Choose Basic',
    href: `${PANEL_URL}/panel?routeName=panel_store_product&id=3`,
    ramMb: 2048,
    specs: { ram: '2 GB', cpu: '0.8 vCPU', storage: '4 GB SSD', bandwidth: 'Fair use' },
    features: [
      'Everything in Starter',
      '4× the Starter resources',
      'Stripe wallet billing, optional auto-renewal',
      'Discord and email support',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '$12',
    description: 'For larger bots and heavier workloads.',
    ctaLabel: 'Choose Premium',
    href: `${PANEL_URL}/panel?routeName=panel_store_product&id=4`,
    ramMb: 6144,
    specs: { ram: '6 GB', cpu: '2.4 vCPU', storage: '12 GB SSD', bandwidth: 'Fair use' },
    features: [
      'Everything in Basic',
      '12× the Starter resources',
      'Headroom for large bots and shards',
      'Priority Discord and email support',
    ],
  },
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    title: 'Create an account',
    description: 'Sign in with Discord or Google at dash.morgy.host and pick a plan.',
  },
  {
    title: 'Upload your bot',
    description: 'Add your files or an archive in the web file manager, or use SFTP.',
  },
  {
    title: 'Press start',
    description: 'Watch the live console. Crash restarts and DDoS protection help keep it online.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What uptime can I expect?',
    answer:
      'Bots run on our SSD servers in France, with automated health checks and crash recovery. Hosting is best effort. There is no formal uptime SLA.',
  },
  {
    question: 'Which languages and runtimes can I use?',
    answer:
      'Twelve are ready to go: Node.js (discord.js, Eris, Nodemon), Python (discord.py, py-cord, nextcord), Java (JDA, Javacord), TypeScript, Go, Rust, Bun, Deno, C# (.NET), Dart, Elixir and Luvit.',
  },
  {
    question: 'How does the Free plan work?',
    answer:
      'You get a container with 128 MB RAM, 256 MB SSD and 0.1 vCPU, plus the web console, file manager, SFTP and 1 backup slot. No credit card needed. The limit is 1 Free server per account or IP. A Free server runs for 3 days at a time, and you can renew it for free from your dashboard whenever you like. If you don’t renew, it is suspended automatically.',
  },
  {
    question: 'How do I deploy or update my bot?',
    answer:
      'Upload your files or an archive in the web file manager at dash.morgy.host, or over SFTP. The file manager can also extract archives and import from a URL. Startup settings, backups and live logs are in the same panel.',
  },
  {
    question: 'How do I pay?',
    answer:
      'Top up your wallet by card through Stripe, then use the balance for any paid plan. Plans start at $1 for 30 days, and each dollar adds 512 MB RAM, 1 GB SSD and 0.2 vCPU. Auto-renewal is optional, draws only from your wallet, and can be turned off anytime in server settings. You can also earn wallet credit through our optional AFK and referral programs. All sales are final outside our 14-day EU/EEA/UK withdrawal policy.',
    links: [{ label: 'Read the Refund Policy', href: '/legal/refunds' }],
  },
  {
    question: 'Where do I get help?',
    answer:
      'Ask staff and other developers in our Discord, or check the quickstart guide for runtime setup. For help with your account, email us.',
    links: [
      { label: 'Join the Discord', href: DISCORD_URL },
      { label: SUPPORT_EMAIL, href: `mailto:${SUPPORT_EMAIL}` },
    ],
  },
];
