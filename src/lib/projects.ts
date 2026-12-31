// src/lib/projects.ts
// Selected work. Each entry merges several internal builds into one
// client-facing project. Shown on /projects and teased on the home page.

export const PROJECT_FILTERS = [
  { key: 'all', label: 'All work' },
  { key: 'manufacturing', label: 'Manufacturing' },
  { key: 'finance', label: 'Finance & Export' },
  { key: 'people', label: 'HR & People' },
  { key: 'web', label: 'Web & Sales' },
] as const;

export type ProjectFilter = (typeof PROJECT_FILTERS)[number]['key'];

export type Project = {
  slug: string;
  category: Exclude<ProjectFilter, 'all'>;
  tag: string;
  title: string;
  summary: string;
  features: string[];
  flow: string[];
  platforms: string[];
  milestone: string;
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: 'shipment-automation',
    category: 'finance',
    tag: 'Logistics · Shipping',
    title: 'Shipment Automation',
    summary:
      'Upload an invoice and the shipment is created for you, label included. No more typing every invoice into the courier’s system by hand.',
    features: [
      'Invoice upload creates the shipment automatically',
      'Shipping label generated in the same step',
      'Live with FedEx, with other carriers coming next',
    ],
    flow: ['Upload invoice', 'Read details', 'Create shipment', 'Generate label', 'Ready to ship'],
    platforms: ['FedEx integration', 'Invoice automation'],
    milestone: 'Live with FedEx · more carriers coming',
    featured: true,
  },
  {
    slug: 'cad-cam',
    category: 'manufacturing',
    tag: 'Manufacturing · CAD/CAM',
    title: 'CAD/CAM Management System',
    summary:
      'One place to track every jewellery design from the first sketch to the casting floor, so nobody has to ask where a design is.',
    features: [
      'Live status for every design across CAD and CAM',
      'Design priority queue for rush orders',
      'Version history and update tracking',
    ],
    flow: ['Design brief', 'CAD', 'CAM', 'Casting', 'Production'],
    platforms: ['Desktop app', 'Database'],
    milestone: 'Now on version 3',
    featured: true,
  },
  {
    slug: 'production-floor',
    category: 'manufacturing',
    tag: 'Manufacturing · Shop floor',
    title: 'Production Floor Automation',
    summary:
      'Fast keyboard-driven tools for every department on the floor, which cut the clicks and typing out of daily production entry.',
    features: [
      'Accept, QC, casting, setting and filing cell entries',
      'Gold and finding requisitions, gate passes, order raising',
      'Daily output, WIP and bagging reports on demand',
    ],
    flow: ['Accept', 'QC', 'Casting', 'Setting', 'Filing', 'Dispatch'],
    platforms: ['Desktop tools', 'Hotkey automation'],
    milestone: 'Used across every production cell',
    featured: true,
  },
  {
    slug: 'attendance-payroll',
    category: 'people',
    tag: 'HR · Mobile + Desktop',
    title: 'Attendance & Payroll Suite',
    summary:
      'An Android app and a desktop console that take a worker from check-in to payslip without a spreadsheet in between.',
    features: [
      'Mobile attendance with visitor QR check-in',
      'Desktop console for HR with multi-user logins',
      'Attendance flows straight into salary calculation',
    ],
    flow: ['Check-in', 'Attendance', 'HR review', 'Payroll', 'Payslip'],
    platforms: ['Android app', 'Desktop app'],
    milestone: '7 app releases and counting',
    featured: true,
  },
  {
    slug: 'export-reporting',
    category: 'finance',
    tag: 'Export · Reporting',
    title: 'Diamond & Export Reporting',
    summary:
      'Client-specific diamond reports and export paperwork generated in minutes instead of being rebuilt by hand for every shipment.',
    features: [
      'Custom report formats for each client',
      'Diamond, PD, FC and FD reports',
      'Export registers, comparisons, catalogues and certificates of origin',
    ],
    flow: ['Stock data', 'Diamond report', 'Export register', 'Shipment', 'COO certificate'],
    platforms: ['Excel automation', 'Report engine'],
    milestone: 'Formats for multiple export clients',
  },
  {
    slug: 'accounts',
    category: 'finance',
    tag: 'Finance · Accounts',
    title: 'Accounts & Compliance Automation',
    summary:
      'The daily accounts grind, from journal entries to GST workings and invoices, turned into a repeatable process the accounts team can trust.',
    features: [
      'Journal entries, GSTR and ECGC workings',
      'Stock register and stock valuation',
      'Invoice headers and printing, plus PDF, Word and Excel merging',
    ],
    flow: ['Invoices', 'Journal entries', 'Stock', 'GST & ECGC'],
    platforms: ['Excel automation', 'Desktop tools'],
    milestone: 'Entries, stock, GST and invoicing in one flow',
  },
  {
    slug: 'email',
    category: 'finance',
    tag: 'Communication · Email',
    title: 'Smart Email Automation',
    summary:
      'Reports and account emails that send themselves on schedule, so the right numbers reach the right people every day.',
    features: [
      'Scheduled accounts and report emails',
      'Automatic daily summaries',
      'Deployed and running without manual sends',
    ],
    flow: ['Data', 'Report', 'Summary', 'Inbox'],
    platforms: ['Email automation'],
    milestone: 'Runs daily, hands-free',
  },
  {
    slug: 'ecommerce',
    category: 'web',
    tag: 'E-commerce · B2C',
    title: 'Jewellery E-commerce Platforms',
    summary:
      'B2C storefronts and collection launches that sell online, connected to the product and stock data the business already runs on.',
    features: [
      'Brand websites and collection launches',
      'Razorpay payments built in',
      'Connected to product and stock data',
    ],
    flow: ['Collection', 'Storefront', 'Checkout', 'Razorpay'],
    platforms: ['Website', 'Payments'],
    milestone: 'Multiple collections launched',
  },
];

// Smaller builds, shown as a compact list under the main projects.
export const ALSO_DELIVERED = [
  'Excel macros for 10+ gem & jewellery exporters',
  'Productivity hotkeys for Excel, Word, Outlook, Gmail, Chrome and WhatsApp',
  'Dynamic QR scanner',
  'Customer master management',
  'Invoice PDF, Word and Excel mergers',
  'IT support and maintenance register tools',
  'Gold rate and exchange rate feeds',
  'Video upload automation',
] as const;

export const PROJECT_STATS = [
  { value: '8', label: 'Flagship systems' },
  { value: 'V3', label: 'CAD/CAM system release' },
  { value: '7', label: 'Attendance app releases' },
  { value: '10+', label: 'Exporters using our macros' },
] as const;
