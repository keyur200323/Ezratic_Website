// src/lib/home-content.ts
// Text for the "What we do" and "How we work" sections on the home page.

export const SERVICES_SECTION = {
  label: '( 01 ) What we do',
  title: 'We automate the busywork, so your team can focus on the business.',
  lead: 'Four ways we take repetitive, manual work off your plate, from the shop floor to the accounts team.',
};

export const SERVICE_CARDS = [
  {
    number: '01',
    tag: 'Automate',
    title: 'Process Automation',
    description:
      'Repetitive tasks in Excel, email and desktop software, done automatically and without errors.',
    points: ['Excel & VBA macros', 'Desktop & hotkey tools', 'Email & report automation'],
  },
  {
    number: '02',
    tag: 'Infrastructure',
    title: 'Cloud & Infrastructure',
    description:
      'Servers, networks and cloud set up properly, so your systems stay fast, backed up and available.',
    points: ['Cloud migration', 'Backups & recovery', 'Servers & networks'],
  },
  {
    number: '03',
    tag: 'Protect',
    title: 'Managed IT & Security',
    description:
      'We keep an eye on your IT and keep it secure, so problems are caught before they stop work.',
    points: ['Monitoring & alerts', 'Security & access control', 'IT support desk'],
  },
  {
    number: '04',
    tag: 'Build',
    title: 'AI & Custom Software',
    description:
      'Software built around the way your business works, from desktop apps to dashboards and AI tools.',
    points: ['Desktop & web apps', 'Dashboards & reports', 'AI assistants'],
  },
] as const;

export const PROCESS_SECTION = {
  label: '( 02 ) How we work',
  title: 'From the first call to a system that runs on its own.',
  lead: 'A simple four-step process, with you involved at every stage.',
};

export const PROCESS_TIMELINE = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We talk through your process, find where time is lost and agree what a good result looks like.',
    tag: 'Free consultation',
  },
  {
    number: '02',
    title: 'Plan',
    description:
      'We map the workflow and confirm the scope, timeline and cost before any work starts.',
    tag: 'Clear scope & quote',
  },
  {
    number: '03',
    title: 'Build & test',
    description:
      'We build in small steps and test with your real data, showing you progress along the way.',
    tag: 'Regular demos',
  },
  {
    number: '04',
    title: 'Launch & support',
    description:
      'We go live, train your team and stay on to fix issues and keep improving the system.',
    tag: 'Training & support',
  },
] as const;
