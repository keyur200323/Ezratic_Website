// src/lib/constants.ts

export const SITE_NAME = 'ezratic';
export const SITE_DESCRIPTION = 'Automation & IT Solutions';
export const SITE_URL = 'https://ezratic.com';
export const CONTACT_EMAIL = 'info@ezratic.in';
export const CONTACT_PHONE = '+918928174357';

export const NAV_LINKS = [
  { label: 'Services', href: '/#services' },
  { label: 'Process', href: '/#process' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/#contact' },
] as const;

export const MARQUEE_ITEMS = [
  'Automation',
  'Cloud',
  'Cybersecurity',
  'AI Agents',
  'DevOps',
  'Managed IT',
] as const;

export const STATS = [
  { value: 240, suffix: '+', label: 'Workflows automated' },
  { value: 99, suffix: '.9%', label: 'Uptime delivered' },
  { value: 70, suffix: '%', label: 'Less manual effort' },
  { value: null, display: '24/7', label: 'Monitoring & support' },
] as const;

export const SERVICES = [
  {
    tag: '01 / Automate',
    title: 'Process Automation',
    description:
      'RPA, workflow orchestration and API integrations that remove repetitive work across finance, HR and operations.',
  },
  {
    tag: '02 / Infrastructure',
    title: 'Cloud & Infrastructure',
    description:
      'Migrations, hybrid architecture and infrastructure-as-code, built for scale and engineered to stay up.',
  },
  {
    tag: '03 / Protect',
    title: 'Managed IT & Security',
    description:
      'Proactive monitoring, zero-trust security, backups and a help desk that actually answers.',
  },
  {
    tag: '04 / Build',
    title: 'AI & Custom Software',
    description:
      'Intelligent agents, dashboards and bespoke tools tailored to how your business really works.',
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Audit',
    description:
      'We map your systems, bottlenecks and hidden manual work to find where automation pays back fastest.',
  },
  {
    step: '02',
    title: 'Design',
    description:
      'A clear architecture and roadmap, with measurable outcomes agreed up front.',
  },
  {
    step: '03',
    title: 'Deploy',
    description:
      'Rapid, iterative delivery with zero-drama cutovers and your team trained along the way.',
  },
  {
    step: '04',
    title: 'Evolve',
    description:
      'Continuous monitoring and optimisation, so your systems keep getting smarter.',
  },
] as const;

// Logo paths (place your actual logo files in /public/images/)
export const LOGO_DARK = '/images/logo-dark.png';
export const LOGO_LIGHT = '/images/logo-light.png';

 