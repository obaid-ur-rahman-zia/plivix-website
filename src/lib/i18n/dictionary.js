import { ar } from "./dict-ar";
import { zh } from "./dict-zh";

/**
 * UI copy, English + Bengali (Arabic and Chinese live in dict-ar.js / dict-zh.js). CMS-managed content (services, projects,
 * testimonials, pricing, FAQs) carries its own `_bn` columns instead.
 * Arrays are allowed as values (read them with `t("some.key")`).
 */

const en = {
  formV2: {"say": "Say it “ply-vix”", "formEyebrow": "Send a message", "formNote": "Prefer email? Write to", "required": "Required fields"},
  careV3: {
    "eyebrow": "After launch",
    "t1": "We don't disappear",
    "t2": "after launch.",
    "lead": "The team that built your system keeps it running: hosting, updates, backups and a person to call.",
    "rows": [
      {
        "t": "Hosting & monitoring",
        "d": "We run it and watch it, so problems are fixed before you notice."
      },
      {
        "t": "Updates & security",
        "d": "Patches, dependency updates and security fixes, every month."
      },
      {
        "t": "Daily backups",
        "d": "Your data is backed up every day and restores are tested."
      },
      {
        "t": "A named engineer",
        "d": "One person who knows your system answers your questions."
      },
      {
        "t": "One price, in writing",
        "d": "Fixed monthly fee agreed up front. No surprise invoices."
      }
    ],
    "from": "Care plans from",
    "price": "$150",
    "per": "/ month",
    "cta": "Ask about care plans"
  },
  servicesV2: {
    "eyebrow": "Services",
    "title1": "Everything you need,",
    "title2": "from one team.",
    "lead": "Pick one service or the whole journey. Every project gets the same senior team.",
    "more": "View",
    "also": "We also build:"
  },
  processV2: {
    "eyebrow": "How we work",
    "title": "From idea to launch, step by step.",
    "lead": "One team from the first call to launch day. Clear steps, no surprises.",
    "link": "See how we work",
    "steps": [
      {
        "t": "Idea",
        "d": "We learn your goals and how your business runs.",
        "w": "Day 1",
        "x": [
          "Free call",
          "Your goals",
          "Your users"
        ]
      },
      {
        "t": "Scope & plan",
        "d": "A written scope and a clear plan.",
        "w": "Week 1",
        "x": [
          "Written scope",
          "Milestones",
          "Timeline"
        ]
      },
      {
        "t": "Design",
        "d": "Screens you can click through before we build.",
        "w": "Week 1–2",
        "x": [
          "Wireframes",
          "UI design",
          "Clickable prototype"
        ]
      },
      {
        "t": "Development",
        "d": "Working software every two weeks.",
        "w": "Week 2–10",
        "x": [
          "Sprints",
          "Demo every 2 weeks",
          "Code you own"
        ]
      },
      {
        "t": "Security & speed",
        "d": "Tested, fast and protected before go-live.",
        "w": "Before go-live",
        "x": [
          "Testing",
          "Performance",
          "Backups"
        ]
      },
      {
        "t": "Launch",
        "d": "Go-live, training and a named engineer after.",
        "w": "Launch day",
        "x": [
          "Go-live",
          "Team training",
          "Ongoing support"
        ]
      }
    ],
    "count": "steps",
    "total": "First release in about",
    "weeks": "8–12 weeks",
    "step": "Step"
  },
  teamV2: {
    "avail": "Taking new projects",
    "hello": "Hello,",
    "im": "I'm ",
    "lead": "You work directly with the founder and a small senior team, from the first call to launch day. No hand-offs, no account managers.",
    "cta": "Book a free call",
    "more": "Meet the team",
    "tools": "Tools we use",
    "drag": "Drag me"
  },
  voicesV2: {
    "eyebrow": "Testimonials",
    "view": "View project"
  },
  revealV2: {
    "before": "Launching is just the beginning. We stay with you ",
    "hl": "after launch,",
    "after": " keep your system fast, safe and up to date, and help it grow with your business."
  },
  careV2: {
    "tag1": "Plivix care",
    "t1a": "We don't disappear",
    "t1b": "after launch.",
    "d1": "Hosting, updates, backups and support, handled by the same team that built your system.",
    "chips1": [
      "Hosting",
      "Updates",
      "Backups",
      "Security",
      "Support"
    ],
    "status": [
      "Backup · Completed",
      "Security · Protected",
      "Update · Deployed",
      "Support request · Solved"
    ],
    "tag2": "Fixed price",
    "t2": "One price, in writing.",
    "d2": "A written scope and a fixed quote before we start. No surprise invoices.",
    "note2": "Ask for a quote on your first call.",
    "quote": {
      "title": "Quote #PLX-2048",
      "rows": [
        [
          "Discovery & scope",
          "Included"
        ],
        [
          "Design",
          "Fixed"
        ],
        [
          "Development",
          "Fixed"
        ],
        [
          "Launch & training",
          "Included"
        ]
      ],
      "total": "Total",
      "approved": "Approved"
    }
  },
  faqV2: {
    "eyebrow": "FAQ",
    "title1": "Questions",
    "title2": "clients ask.",
    "lead": "Still have a question? Email us and a senior engineer replies."
  },
  brandV2: {
    "left": "Software studio",
    "right": "From idea to launch"
  },
  ctaV2: {
    "l1": "Have an idea?",
    "pre": "Let's ",
    "words": [
      "build it.",
      "design it.",
      "launch it."
    ],
    "sub": "Book a free discovery call. No commitment. We reply within one business day.",
    "call": "Book a free call",
    "msg": "Send a message"
  },
  footerV2: {
    "tag": "Plivix Technologies · Software studio",
    "place": "Serving clients worldwide",
    "studio": "Studio",
    "connect": "Connect",
    "contact": "Contact",
    "top": "Back to top",
    "privacy": "Privacy",
    "terms": "Terms",
    "rights": "All rights reserved."
  },
  assistant: {
    leadSent: "Thanks, {name}! I've sent your details to the team. You'll get an email from us within one working day.",
    leadFail: "I couldn't send your details just now. Please email {email} or use the contact form.",
    leadSending: "Sending your details…",
    name: "Plivix assistant",
    sub: "Ask anything about Plivix",
    open: "Chat with the Plivix assistant",
    close: "Close chat",
    hello: "Hi! Ask me about our services, our work or how a project runs.",
    placeholder: "Ask a question…",
    send: "Send",
    thinking: "Thinking…",
    error: "Sorry, something went wrong. Please try again or use the contact form.",
    suggestions: ["What do you build?", "Do you build mobile apps?", "How long does an ERP take?"],
    note: "AI answers can be wrong. To start a project, use the contact form.",
  },
  teamPage: {
    eyebrow: "Team",
    title1: "The people",
    title2: "behind Plivix.",
    lead: "A small senior team. You talk to the people who design and build your product, from the first call to launch day.",
    founder: "Founder",
    people: "people",
    joinTitle: "Want to build with us?",
    joinLead: "Tell us about your project. We reply within one working day.",
    cta: "Start a project",
  },
  nav: {
    home: "Home",
    team: "Team",
    products: "Products",
    work: "Work",
    services: "Services",
    solutions: "ERP & Solutions",
    pricing: "Pricing",
    about: "About",
    careers: "Careers",
    contact: "Contact",
    talk: "Start a project",
    menuOpen: "Open menu",
    menuClose: "Close menu",
  },
  common: {
    startProject: "Start a project",
    getQuote: "Get a free quote",
    seeWork: "See our work",
    viewAll: "View all",
    allServices: "All services",
    allSolutions: "See all solutions",
    seePricing: "See pricing",
    from: "From",
    custom: "Custom quote",
    approx: "approx.",
    scroll: "Scroll to explore",
    whatsapp: "WhatsApp",
    callUs: "Book a call",
  },
  hero: {
    pill: "Taking on new projects · 2026",
    pillShort: "Taking projects · 2026",
    line1: "Software that",
    hl: "runs",
    line2: "your business.",
    sub: "ERP, web, mobile and AI software for growing companies worldwide. One senior team, one fixed price.",
    caps: ["ERP Systems", "Web Platforms", "Mobile Apps", "AI Automation", "Data & Analytics"],
    capsLabel: "/ What we build",
    metaLeft: "Serving clients worldwide",
    proof: ["Fixed-price proposals", "Bangla + English interfaces", "You own the source code"],
  },
  heroV2: {
    line1: "From Idea",
    prefix: "to ",
    suffix: ".",
    words: ["Launch", "ERP", "Website", "App", "AI Agent"],
    aria: "From idea to launch: ERP systems, websites, apps and AI agents.",
    sub: "We design and build ERP systems, websites, apps and AI automation, from the first call to launch day. You own the code.",
    cta: "Start a project",
    work: "View our work",
    drag: "Drag to explore",
  },
  workV2: {
    eyebrow: "Selected work",
    title1: "Real products",
    title2: "for real clients.",
    lead: "ERP systems, platforms, games and apps we have shipped. Every card opens the full case study.",
    all: "View all projects",
    open: "Open case study",
  },
  marquee: ["ERP", "CRM", "HR & Payroll", "Inventory", "POS", "E-commerce", "Mobile apps", "Dashboards", "Automation"],
  manifesto: {
    label: "/01 how we work",
    text: "Small senior team. Price in writing before we start. Working software every two weeks. You keep the code.",
  },
  services: {
    eyebrow: "What we do",
    title: "Services.",
    all: "All services",
    explore: "Explore",
    details: "Details",
  },
  solutions: {
    eyebrow: "ERP & business software",
    title: "One system for the whole company.",
    lead: "Spreadsheets, billing tools and WhatsApp threads, replaced by one system built around how you work.",
    modulesTitle: "Modules",
    modulesHint: "Start with what hurts most.",
    modules: [
      { t: "Inventory & warehouse", d: "Stock by location, batches, reorder alerts, barcode scanning." },
      { t: "Sales & CRM", d: "Quotes, orders, invoices, customer history and follow-ups." },
      { t: "Purchasing", d: "Supplier records, purchase orders, goods receipt, payables." },
      { t: "Accounting & VAT", d: "Ledgers, multi-currency, VAT-ready invoices, bank reconciliation." },
      { t: "HR & payroll", d: "Attendance, leave, salary sheets, overtime and payslips." },
      { t: "Production", d: "Bills of material, work orders, costing and wastage tracking." },
      { t: "POS & retail", d: "Fast billing, multi-outlet stock, cash-up, loyalty." },
      { t: "Reports & dashboards", d: "Live numbers for owners, not exports you have to clean by hand." },
    ],
    industriesTitle: "Who we build for",
    industries: [
      { t: "Garments & textile", d: "Buyer orders, style and size matrix, production lines, wages." },
      { t: "Retail & wholesale", d: "Multi-branch stock, credit sales, supplier dues." },
      { t: "Manufacturing", d: "Raw material to finished goods, with real costing." },
      { t: "Distribution & logistics", d: "Route sales, delivery tracking, collections." },
      { t: "Clinics & pharmacy", d: "Patient records, billing, medicine stock and expiry." },
      { t: "Schools & training", d: "Admissions, fees, attendance and results." },
    ],
    localTitle: "Built for here and abroad",
    local: ["Multilingual interfaces", "Multi-currency", "Local payment gateways", "Cloud or your server"],
    cta: "Plan my ERP",
    ctaNote: "Free 30-minute call. Honest advice.",
    canvasHint: "Drag to rotate",
    pageTitle: "ERP & business software",
    pageLead: "Custom ERP, CRM, HR, inventory and POS systems for companies that have outgrown spreadsheets.",
  },
  process: {
    eyebrow: "How a project runs",
    title: "Four steps, no surprises.",
    steps: [
      { t: "Discovery", d: "A free call. We learn how you work.", w: "Week 1" },
      { t: "Scope & fixed quote", d: "Written scope, one fixed price.", w: "Week 1–2" },
      { t: "Build in sprints", d: "Working software every two weeks.", w: "Week 2–10+" },
      { t: "Launch & support", d: "Go-live, training, a named engineer after.", w: "After launch" },
    ],
  },
  projects: {
    eyebrow: "Selected work",
    title: "Recent projects",
    scroll: "Scroll →",
    all: "All",
    view: "View case",
  },
  products: {
    eyebrow: "Products",
    title: "Ready-made, then made yours.",
    lead: "Start from a working base. Go live in weeks, not months.",
    demo: "Book a demo",
    all: "All products",
    items: [
      { id: "erp", t: "Plivix ERP", d: "Stock, sales, purchase and accounts in one place.", tags: ["Inventory", "Sales", "Accounts", "VAT"], s: "4–8 wks" },
      { id: "pos", t: "Plivix POS", d: "Fast billing for shops and multi-outlet retail.", tags: ["Offline", "Barcode", "Payments"], s: "1–2 wks" },
      { id: "hr", t: "Plivix HR", d: "Attendance, leave and payroll with payslips.", tags: ["Attendance", "Payroll", "Leave"], s: "2–4 wks" },
      { id: "store", t: "Plivix Store", d: "An online shop that shares stock with your ERP.", tags: ["E-commerce", "COD", "Courier"], s: "2–4 wks" },
    ],
  },
  stats: { eyebrow: "In numbers" },
  testimonials: { eyebrow: "What clients say" },
  pricing: {
    eyebrow: "Pricing",
    title: "Clear starting prices.",
    lead: "Starting prices to plan your budget. Final quote in writing.",
    note: "USD, excluding hosting and licences. Invoiced in USD or your local currency; local amounts are a guide.",
    support: "Monthly support and maintenance plans start at $150.",
    cta: "Request this quote",
    contact: "Talk to us",
    perProject: "one-time project",
    pageTitle: "Software pricing",
    pageLead: "Starting prices for websites, apps, ERP systems and custom software.",
    compareTitle: "What is always included",
    included: [
      "Written scope and fixed price",
      "Source code and documentation handed over",
      "Responsive design that works on phones",
      "Security basics and daily backups",
      "Training for your team",
      "Bug-fix warranty after launch",
    ],
  },
  faq: {
    eyebrow: "Questions",
    title: "Things people ask before they hire us.",
    stillTitle: "Still unsure?",
    stillText: "Message us. A senior engineer replies.",
  },
  cta: {
    eyebrow: "Let's build",
    l1: "Have a project",
    l2: "in mind?",
    text: "Tell us what you want to fix. We reply within one business day.",
    button: "Start a project",
  },
  footer: {
    sitemap: "Sitemap",
    services: "Services",
    social: "Social",
    contact: "Contact",
    avail: "Taking new projects",
    rights: "Plivix Technologies. All rights reserved.",
    tagline: "ERP, web, mobile and AI software for companies worldwide.",
    reg: "Serving clients worldwide.",
    links: {
      erp: "ERP systems",
      web: "Web platforms",
      app: "Mobile apps",
      ai: "AI automation",
      data: "Data & analytics",
      pricing: "Pricing",
    },
  },
  menu: {
    blurb: "Plivix Technologies builds ERP, web, mobile and AI software for companies worldwide.",
  },
  contact: {
    eyebrow: "Contact",
    h1a: "Tell us what you want to",
    h1b: "build",
    lead: "We reply within one business day. Share what you know and we will fill in the rest.",
    name: "Name",
    email: "Email",
    phone: "Phone / WhatsApp (optional)",
    company: "Company (optional)",
    service: "What do you need?",
    select: "— select —",
    budget: "Budget range",
    budgetOpts: ["Under $2,000", "$2,000 – $6,000", "$6,000 – $15,000", "$15,000+", "Not sure yet"],
    message: "Tell us about your project",
    placeholder: "What are you building? Timeline? Anything that must work a certain way?",
    send: "Send message",
    sending: "Sending…",
    sent: "Message sent.",
    sentText: "We will be in touch within one business day.",
    error: "Something went wrong. Please email us directly.",
    direct: "Direct",
    hours: "Hours",
    location: "Location",
    next: "What happens next",
    steps: [
      "Intro call within one business day.",
      "Scope document and project plan in 3–5 days.",
      "Kick-off within the week if it is a fit.",
    ],
    serviceOpts: [
      "ERP / business system",
      "Website",
      "Web application",
      "Mobile app",
      "AI automation",
      "Data & analytics",
      "Something else",
    ],
  },
  glance: {
    eyebrow: "At a glance",
    title: "Plivix Technologies in short",
    rows: [
      ["What we do", "Custom ERP systems, web platforms, mobile apps and AI automation."],
      ["Where", "A remote team serving clients worldwide."],
      ["Who it is for", "Growing companies that have outgrown spreadsheets and disconnected tools."],
      ["How we price", "Written fixed-price quotes. Websites from $1,500, apps from $6,000, ERP from $12,000."],
      ["Languages", "English, Bangla, Arabic and Chinese: your screens, invoices and reports."],
      ["Contact", "contact@plivix-tech.com. We reply within one business day."],
    ],
  },
  legal: {
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    updated: "Last updated: November 2026",
  },
  notFound: { title: "Page not found", text: "The page you are looking for does not exist or has moved.", home: "Back to home" },
  pages: {
    portfolio: {
      eyebrow: "Selected work",
      h1a: "Systems we have",
      h1b: "shipped",
      lead: "Recent launches across web, mobile, AI and data.",
    },
    project: {
      caseStudy: "Case study",
      open: "Open project link",
      media: "Project media",
      external: "External media",
      client: "Client",
      year: "Year",
      stack: "Stack",
      next: "Next",
      link: "Project link",
    },
    services: {
      eyebrow: "Services",
      h1a: "What we",
      h1b: "build",
      lead: "ERP, web, mobile, AI and data, from one senior team.",
      all: "All",
      discuss: "Discuss this service",
      learnMore: "Learn more",
    },
    about: {
      eyebrow: "About",
      h1a: "A small team,",
      h1b: "careful",
      h1c: "work.",
      lead: "A software company building ERP, web, mobile and AI systems for clients around the world.",
      brand: {
        eyebrow: "Brand story",
        title: "What Plivix means",
        body: "The name joins two ideas. PLI is how we work. VIX is where we are going.",
        parts: [
          { k: "PLI", t: "Progress, Logic & Innovation", d: "Steady progress, clear reasoning and new ideas in every system we build." },
          { k: "VIX", t: "Vision, Intelligence & X", d: "A clear vision, intelligent software, and X for the possibilities still ahead." },
        ],
        motto: "Progress through Logic, Innovation through Vision.",
      },
      howEyebrow: "How we work",
      valuesA: "Values",
      valuesB: "we work by",
      values: [
        { title: "Fewer projects, done properly", body: "Senior attention on every project. Every change reviewed." },
        { title: "Working software, not slides", body: "Judged by what it does once it runs." },
        { title: "Quality you can check", body: "Fast, accessible, typed and monitored. Numbers shared." },
        { title: "AI with limits", body: "Tested, logged and cost-capped from day one." },
      ],
      timelineEyebrow: "Timeline",
      timeline: [
        { year: "2022", event: "Started out. First production project delivered in 8 weeks." },
        { year: "2023", event: "Team grows to five engineers across web, mobile and machine learning." },
        { year: "2024", event: "AI automation work begins; 9 automated workflows in production." },
        { year: "2025", event: "Data and analytics work begins; more than 40 systems delivered." },
        { year: "2026", event: "Company registered; ERP and business software added." },
      ],
      teamEyebrow: "Team",
      teamA: "People behind",
      teamB: "the work",
      teamLead: "A small senior team. You talk to the people who build your system.",
      ctaTitle: "Want to work with us?",
    },
    careers: {
      eyebrow: "Careers",
      h1a: "Learn by",
      h1b: "building",
      lead: "Real client projects, production code, senior mentors.",
      none: "No open roles right now. Check back soon.",
      apply: "Apply",
    },
  },
  loader: { loading: "Loading" },
  theme: { system: "System", light: "Light", dark: "Dark", label: "Theme" },
  sticky: { talk: "Get a free quote" },
  loc: {
    tagline: "Serving clients worldwide",
    bd: "",
    pk: "",
    phone: "Phone",
    hours: "Sun – Thu · 9:00 – 18:00",
  },
};

const bn = {
  formV2: {"say": "উচ্চারণ: “প্লাই-ভিক্স”", "formEyebrow": "মেসেজ পাঠান", "formNote": "ইমেইল পছন্দ? লিখুন", "required": "আবশ্যক ঘর"},
  careV3: {
    "eyebrow": "লঞ্চের পরে",
    "t1": "লঞ্চের পর",
    "t2": "আমরা হারিয়ে যাই না।",
    "lead": "যে টিম আপনার সিস্টেম বানিয়েছে তারাই এটি চালু রাখে: হোস্টিং, আপডেট, ব্যাকআপ এবং ফোন করার মতো একজন মানুষ।",
    "rows": [
      {
        "t": "হোস্টিং ও মনিটরিং",
        "d": "আমরা চালাই ও নজর রাখি, যাতে আপনি টের পাওয়ার আগেই সমস্যা ঠিক হয়।"
      },
      {
        "t": "আপডেট ও নিরাপত্তা",
        "d": "প্রতি মাসে প্যাচ, ডিপেন্ডেন্সি আপডেট ও নিরাপত্তা সংশোধন।"
      },
      {
        "t": "প্রতিদিন ব্যাকআপ",
        "d": "প্রতিদিন আপনার ডেটার ব্যাকআপ, আর রিস্টোর পরীক্ষিত।"
      },
      {
        "t": "নির্দিষ্ট একজন ইঞ্জিনিয়ার",
        "d": "আপনার সিস্টেম চেনেন এমন একজন আপনার প্রশ্নের উত্তর দেন।"
      },
      {
        "t": "একটি মূল্য, লিখিতভাবে",
        "d": "আগেই ঠিক করা নির্দিষ্ট মাসিক ফি। হঠাৎ কোনো বিল নয়।"
      }
    ],
    "from": "কেয়ার প্ল্যান শুরু",
    "price": "$150",
    "per": "/ মাস",
    "cta": "কেয়ার প্ল্যান সম্পর্কে জানুন"
  },
  servicesV2: {
    "eyebrow": "সেবা",
    "title1": "যা দরকার সবই,",
    "title2": "একটি টিম থেকে।",
    "lead": "একটি সেবা নিন বা পুরো যাত্রা। প্রতিটি প্রজেক্টে একই অভিজ্ঞ টিম।",
    "more": "দেখুন",
    "also": "আমরা আরও বানাই:"
  },
  processV2: {
    "eyebrow": "আমাদের কাজের ধরন",
    "title": "আইডিয়া থেকে লঞ্চ, ধাপে ধাপে।",
    "lead": "প্রথম কল থেকে লঞ্চের দিন পর্যন্ত একই টিম। পরিষ্কার ধাপ, কোনো চমক নেই।",
    "link": "আমাদের কাজের ধরন দেখুন",
    "steps": [
      {
        "t": "আইডিয়া",
        "d": "আপনার লক্ষ্য ও ব্যবসার ধরন বুঝি।",
        "w": "দিন ১",
        "x": [
          "ফ্রি কল",
          "আপনার লক্ষ্য",
          "আপনার ব্যবহারকারী"
        ]
      },
      {
        "t": "স্কোপ ও পরিকল্পনা",
        "d": "লিখিত স্কোপ ও স্পষ্ট পরিকল্পনা।",
        "w": "সপ্তাহ ১",
        "x": [
          "লিখিত স্কোপ",
          "মাইলস্টোন",
          "সময়সূচি"
        ]
      },
      {
        "t": "ডিজাইন",
        "d": "বানানোর আগেই ক্লিক করে দেখার মতো স্ক্রিন।",
        "w": "সপ্তাহ ১–২",
        "x": [
          "ওয়্যারফ্রেম",
          "UI ডিজাইন",
          "ক্লিকযোগ্য প্রোটোটাইপ"
        ]
      },
      {
        "t": "ডেভেলপমেন্ট",
        "d": "প্রতি দুই সপ্তাহে চালু সফটওয়্যার।",
        "w": "সপ্তাহ ২–১০",
        "x": [
          "স্প্রিন্ট",
          "প্রতি ২ সপ্তাহে ডেমো",
          "কোড আপনার"
        ]
      },
      {
        "t": "নিরাপত্তা ও গতি",
        "d": "লাইভের আগে পরীক্ষিত, দ্রুত ও সুরক্ষিত।",
        "w": "লাইভের আগে",
        "x": [
          "টেস্টিং",
          "পারফরম্যান্স",
          "ব্যাকআপ"
        ]
      },
      {
        "t": "লঞ্চ",
        "d": "লাইভ, ট্রেনিং এবং পরে একজন নির্দিষ্ট ইঞ্জিনিয়ার।",
        "w": "লঞ্চের দিন",
        "x": [
          "লাইভ",
          "টিম ট্রেনিং",
          "চলমান সাপোর্ট"
        ]
      }
    ],
    "count": "ধাপ",
    "total": "প্রথম রিলিজ মোটামুটি",
    "weeks": "৮–১২ সপ্তাহে",
    "step": "ধাপ"
  },
  teamV2: {
    "avail": "নতুন প্রজেক্ট নিচ্ছি",
    "hello": "হ্যালো,",
    "im": "আমি ",
    "lead": "প্রথম কল থেকে লঞ্চের দিন পর্যন্ত আপনি সরাসরি প্রতিষ্ঠাতা ও ছোট অভিজ্ঞ টিমের সাথে কাজ করবেন। কোনো মধ্যস্থতাকারী নেই।",
    "cta": "ফ্রি কল বুক করুন",
    "more": "টিমের সাথে পরিচিত হোন",
    "tools": "আমরা যা ব্যবহার করি",
    "drag": "টেনে দেখুন"
  },
  voicesV2: {
    "eyebrow": "ক্লায়েন্টদের কথা",
    "view": "প্রজেক্ট দেখুন"
  },
  revealV2: {
    "before": "লঞ্চ তো কেবল শুরু। ",
    "hl": "লঞ্চের পরেও",
    "after": " আমরা পাশে থাকি, আপনার সিস্টেম দ্রুত, নিরাপদ ও আপডেটেড রাখি এবং ব্যবসার সাথে সাথে বাড়াতে সাহায্য করি।"
  },
  careV2: {
    "tag1": "Plivix কেয়ার",
    "t1a": "লঞ্চের পর",
    "t1b": "আমরা হারিয়ে যাই না।",
    "d1": "হোস্টিং, আপডেট, ব্যাকআপ ও সাপোর্ট, যে টিম আপনার সিস্টেম বানিয়েছে তারাই দেখে।",
    "chips1": [
      "হোস্টিং",
      "আপডেট",
      "ব্যাকআপ",
      "নিরাপত্তা",
      "সাপোর্ট"
    ],
    "status": [
      "ব্যাকআপ · সম্পন্ন",
      "নিরাপত্তা · সুরক্ষিত",
      "আপডেট · চালু",
      "সাপোর্ট রিকোয়েস্ট · সমাধান"
    ],
    "tag2": "নির্দিষ্ট মূল্য",
    "t2": "একটি মূল্য, লিখিতভাবে।",
    "d2": "কাজ শুরুর আগে লিখিত স্কোপ ও নির্দিষ্ট কোটেশন। হঠাৎ কোনো বিল নয়।",
    "note2": "প্রথম কলেই কোটেশন চান।",
    "quote": {
      "title": "কোটেশন #PLX-2048",
      "rows": [
        [
          "ডিসকভারি ও স্কোপ",
          "অন্তর্ভুক্ত"
        ],
        [
          "ডিজাইন",
          "নির্দিষ্ট"
        ],
        [
          "ডেভেলপমেন্ট",
          "নির্দিষ্ট"
        ],
        [
          "লঞ্চ ও ট্রেনিং",
          "অন্তর্ভুক্ত"
        ]
      ],
      "total": "মোট",
      "approved": "অনুমোদিত"
    }
  },
  faqV2: {
    "eyebrow": "প্রশ্নোত্তর",
    "title1": "ক্লায়েন্টরা",
    "title2": "যা জানতে চান।",
    "lead": "আরও প্রশ্ন আছে? আমাদের ইমেইল করুন, একজন অভিজ্ঞ ইঞ্জিনিয়ার উত্তর দেবেন।"
  },
  brandV2: {
    "left": "সফটওয়্যার স্টুডিও",
    "right": "আইডিয়া থেকে লঞ্চ"
  },
  ctaV2: {
    "l1": "আইডিয়া আছে?",
    "pre": "চলুন ",
    "words": [
      "বানাই।",
      "ডিজাইন করি।",
      "লঞ্চ করি।"
    ],
    "sub": "ফ্রি ডিসকভারি কল বুক করুন। কোনো বাধ্যবাধকতা নেই। এক কর্মদিবসের মধ্যে উত্তর দিই।",
    "call": "ফ্রি কল বুক করুন",
    "msg": "মেসেজ পাঠান"
  },
  footerV2: {
    "tag": "Plivix Technologies · সফটওয়্যার স্টুডিও",
    "place": "সারা বিশ্বের ক্লায়েন্টদের সেবা দিই",
    "studio": "স্টুডিও",
    "connect": "যুক্ত থাকুন",
    "contact": "যোগাযোগ",
    "top": "উপরে যান",
    "privacy": "গোপনীয়তা",
    "terms": "শর্তাবলি",
    "rights": "সর্বস্বত্ব সংরক্ষিত।"
  },
  assistant: {
    leadSent: "ধন্যবাদ, {name}! আপনার তথ্য টিমের কাছে পাঠিয়েছি। এক কর্মদিবসের মধ্যে আমরা আপনাকে ইমেইল করব।",
    leadFail: "এই মুহূর্তে আপনার তথ্য পাঠানো গেল না। দয়া করে {email}-এ ইমেইল করুন বা কন্টাক্ট ফর্ম ব্যবহার করুন।",
    leadSending: "আপনার তথ্য পাঠানো হচ্ছে…",
    name: "Plivix অ্যাসিস্ট্যান্ট",
    sub: "Plivix সম্পর্কে যা খুশি জিজ্ঞেস করুন",
    open: "Plivix অ্যাসিস্ট্যান্টের সাথে চ্যাট করুন",
    close: "চ্যাট বন্ধ করুন",
    hello: "হ্যালো! আমাদের সার্ভিস, কাজ বা প্রজেক্ট কীভাবে চলে, জিজ্ঞেস করুন।",
    placeholder: "প্রশ্ন লিখুন…",
    send: "পাঠান",
    thinking: "ভাবছি…",
    error: "দুঃখিত, সমস্যা হয়েছে। আবার চেষ্টা করুন বা কন্টাক্ট ফর্ম ব্যবহার করুন।",
    suggestions: ["আপনারা কী বানান?", "আপনারা কি মোবাইল অ্যাপ বানান?", "ERP বানাতে কত সময় লাগে?"],
    note: "AI-এর উত্তর ভুল হতে পারে। প্রজেক্ট শুরু করতে কন্টাক্ট ফর্ম ব্যবহার করুন।",
  },
  teamPage: {
    eyebrow: "টিম",
    title1: "Plivix-এর",
    title2: "পেছনের মানুষেরা।",
    lead: "ছোট, অভিজ্ঞ একটি টিম। প্রথম কল থেকে লঞ্চের দিন পর্যন্ত আপনি সরাসরি তাদের সাথে কথা বলবেন যারা আপনার প্রোডাক্ট ডিজাইন ও তৈরি করে।",
    founder: "প্রতিষ্ঠাতা",
    people: "জন",
    joinTitle: "আমাদের সাথে কাজ করতে চান?",
    joinLead: "আপনার প্রজেক্ট সম্পর্কে বলুন। এক কর্মদিবসের মধ্যে আমরা উত্তর দিই।",
    cta: "প্রজেক্ট শুরু করুন",
  },
  nav: {
    home: "হোম",
    team: "টিম",
    products: "প্রোডাক্ট",
    work: "কাজ",
    services: "সেবা",
    solutions: "ERP ও সলিউশন",
    pricing: "মূল্য",
    about: "আমাদের সম্পর্কে",
    careers: "ক্যারিয়ার",
    contact: "যোগাযোগ",
    talk: "প্রজেক্ট শুরু করুন",
    menuOpen: "মেনু খুলুন",
    menuClose: "মেনু বন্ধ করুন",
  },
  common: {
    startProject: "প্রজেক্ট শুরু করুন",
    getQuote: "ফ্রি কোটেশন নিন",
    seeWork: "আমাদের কাজ দেখুন",
    viewAll: "সব দেখুন",
    allServices: "সব সেবা",
    allSolutions: "সব সলিউশন দেখুন",
    seePricing: "মূল্য দেখুন",
    from: "শুরু",
    custom: "কাস্টম কোটেশন",
    approx: "প্রায়",
    scroll: "নিচে স্ক্রল করুন",
    whatsapp: "হোয়াটসঅ্যাপ",
    callUs: "কল বুক করুন",
  },
  hero: {
    pill: "নতুন প্রজেক্ট নিচ্ছি · ২০২৬",
    pillShort: "প্রজেক্ট নিচ্ছি · ২০২৬",
    line1: "ব্যবসা চালানো হোক",
    hl: "সহজ",
    line2: "আমাদের সফটওয়্যারে।",
    sub: "বিশ্বজুড়ে বর্ধিষ্ণু প্রতিষ্ঠানের জন্য ERP, ওয়েব, মোবাইল ও AI সফটওয়্যার। একই অভিজ্ঞ টিম, একটি নির্দিষ্ট মূল্য।",
    caps: ["ERP সিস্টেম", "ওয়েব প্ল্যাটফর্ম", "মোবাইল অ্যাপ", "AI অটোমেশন", "ডেটা ও অ্যানালিটিক্স"],
    capsLabel: "/ আমরা যা বানাই",
    metaLeft: "সারা বিশ্বে",
    proof: ["নির্দিষ্ট মূল্যের প্রস্তাব", "বাংলা + ইংরেজি ইন্টারফেস", "সোর্স কোড আপনার"],
  },
  heroV2: {
    line1: "আইডিয়া থেকে",
    prefix: "",
    suffix: " পর্যন্ত।",
    words: ["লঞ্চ", "ERP", "ওয়েবসাইট", "অ্যাপ", "AI এজেন্ট"],
    aria: "আইডিয়া থেকে লঞ্চ পর্যন্ত: ERP সিস্টেম, ওয়েবসাইট, অ্যাপ ও AI এজেন্ট।",
    sub: "প্রথম কল থেকে লঞ্চের দিন পর্যন্ত আমরা ERP সিস্টেম, ওয়েবসাইট, অ্যাপ ও AI অটোমেশন ডিজাইন করে বানাই। সোর্স কোড আপনার।",
    cta: "প্রজেক্ট শুরু করুন",
    work: "আমাদের কাজ দেখুন",
    drag: "টেনে দেখুন",
  },
  workV2: {
    eyebrow: "নির্বাচিত কাজ",
    title1: "আসল প্রোডাক্ট,",
    title2: "আসল ক্লায়েন্টের জন্য।",
    lead: "আমাদের তৈরি ERP সিস্টেম, প্ল্যাটফর্ম, গেম ও অ্যাপ। প্রতিটি কার্ডে পুরো কেস স্টাডি।",
    all: "সব প্রজেক্ট দেখুন",
    open: "কেস স্টাডি দেখুন",
  },
  marquee: ["ERP", "CRM", "HR ও পেরোল", "ইনভেন্টরি", "POS", "ই-কমার্স", "মোবাইল অ্যাপ", "ড্যাশবোর্ড", "অটোমেশন"],
  manifesto: {
    label: "/০১ আমাদের কাজের ধরন",
    text: "ছোট, অভিজ্ঞ টিম। কাজের আগেই লিখিত মূল্য। প্রতি দুই সপ্তাহে চালু সফটওয়্যার। সোর্স কোড আপনার।",
  },
  services: {
    eyebrow: "আমরা কী করি",
    title: "সেবাসমূহ।",
    all: "সব সেবা",
    explore: "দেখুন",
    details: "বিস্তারিত",
  },
  solutions: {
    eyebrow: "ERP ও বিজনেস সফটওয়্যার",
    title: "পুরো কোম্পানির জন্য একটি সিস্টেম।",
    lead: "স্প্রেডশিট, বিলিং টুল আর হোয়াটসঅ্যাপের জায়গায় একটি সিস্টেম — আপনার কাজের ধরন অনুযায়ী।",
    modulesTitle: "মডিউল",
    modulesHint: "যেটা সবচেয়ে জরুরি, সেটা দিয়ে শুরু।",
    modules: [
      { t: "ইনভেন্টরি ও গুদাম", d: "লোকেশন অনুযায়ী স্টক, ব্যাচ, রিঅর্ডার অ্যালার্ট, বারকোড স্ক্যান।" },
      { t: "সেলস ও CRM", d: "কোটেশন, অর্ডার, ইনভয়েস, কাস্টমারের ইতিহাস ও ফলো-আপ।" },
      { t: "ক্রয় ব্যবস্থাপনা", d: "সরবরাহকারীর তথ্য, পারচেজ অর্ডার, মাল গ্রহণ, পাওনা।" },
      { t: "হিসাব ও ভ্যাট", d: "খতিয়ান, মাল্টি-কারেন্সি, ভ্যাট-উপযোগী ইনভয়েস, ব্যাংক রিকনসিলিয়েশন।" },
      { t: "HR ও বেতন", d: "হাজিরা, ছুটি, বেতন শিট, ওভারটাইম ও পে-স্লিপ।" },
      { t: "প্রোডাকশন", d: "বিল অব মেটেরিয়াল, ওয়ার্ক অর্ডার, কস্টিং ও অপচয়ের হিসাব।" },
      { t: "POS ও রিটেইল", d: "দ্রুত বিলিং, একাধিক আউটলেটের স্টক, ক্যাশ হিসাব, লয়্যালটি।" },
      { t: "রিপোর্ট ও ড্যাশবোর্ড", d: "মালিকের জন্য লাইভ সংখ্যা — হাতে পরিষ্কার করতে হয় এমন এক্সপোর্ট নয়।" },
    ],
    industriesTitle: "যাদের জন্য বানাই",
    industries: [
      { t: "গার্মেন্টস ও টেক্সটাইল", d: "বায়ার অর্ডার, স্টাইল ও সাইজ ম্যাট্রিক্স, প্রোডাকশন লাইন, মজুরি।" },
      { t: "রিটেইল ও হোলসেল", d: "মাল্টি-ব্রাঞ্চ স্টক, বাকিতে বিক্রি, সরবরাহকারীর পাওনা।" },
      { t: "ম্যানুফ্যাকচারিং", d: "কাঁচামাল থেকে তৈরি পণ্য পর্যন্ত, সঠিক কস্টিংসহ।" },
      { t: "ডিস্ট্রিবিউশন ও লজিস্টিকস", d: "রুট সেলস, ডেলিভারি ট্র্যাকিং, কালেকশন।" },
      { t: "ক্লিনিক ও ফার্মেসি", d: "রোগীর রেকর্ড, বিলিং, ওষুধের স্টক ও মেয়াদ।" },
      { t: "স্কুল ও প্রশিক্ষণ", d: "ভর্তি, ফি, হাজিরা ও ফলাফল।" },
    ],
    localTitle: "দেশ ও বিদেশের জন্য বানানো",
    local: ["বহুভাষিক ইন্টারফেস", "মাল্টি-কারেন্সি", "স্থানীয় পেমেন্ট গেটওয়ে", "ক্লাউড বা আপনার সার্ভার"],
    cta: "আমার ERP পরিকল্পনা করুন",
    ctaNote: "৩০ মিনিটের ফ্রি কল। সৎ পরামর্শ।",
    canvasHint: "ঘুরিয়ে দেখুন",
    pageTitle: "ERP ও বিজনেস সফটওয়্যার",
    pageLead: "স্প্রেডশিট ছাড়িয়ে যাওয়া কোম্পানির জন্য কাস্টম ERP, CRM, HR, ইনভেন্টরি ও POS সিস্টেম।",
  },
  process: {
    eyebrow: "প্রজেক্ট যেভাবে চলে",
    title: "চার ধাপ, কোনো চমক নেই।",
    steps: [
      { t: "ডিসকভারি", d: "ফ্রি কল। আপনার কাজের ধরন বুঝে নিই।", w: "সপ্তাহ ১" },
      { t: "স্কোপ ও নির্দিষ্ট কোটেশন", d: "লিখিত স্কোপ, একটি নির্দিষ্ট মূল্য।", w: "সপ্তাহ ১–২" },
      { t: "স্প্রিন্টে ডেভেলপমেন্ট", d: "প্রতি দুই সপ্তাহে চালু সফটওয়্যার।", w: "সপ্তাহ ২–১০+" },
      { t: "লঞ্চ ও সাপোর্ট", d: "গো-লাইভ, প্রশিক্ষণ, এরপর নির্দিষ্ট ইঞ্জিনিয়ার।", w: "লঞ্চের পর" },
    ],
  },
  projects: {
    eyebrow: "বাছাই করা কাজ",
    title: "সাম্প্রতিক প্রজেক্ট",
    scroll: "স্ক্রল →",
    all: "সব",
    view: "কেস দেখুন",
  },
  products: {
    eyebrow: "প্রোডাক্ট",
    title: "রেডিমেড, তারপর আপনার মতো করে।",
    lead: "চালু একটি বেস থেকে শুরু। মাস নয়, কয়েক সপ্তাহে লাইভ।",
    demo: "ডেমো বুক করুন",
    all: "সব প্রোডাক্ট",
    items: [
      { id: "erp", t: "Plivix ERP", d: "স্টক, বিক্রি, ক্রয় ও হিসাব এক জায়গায়।", tags: ["ইনভেন্টরি", "সেলস", "হিসাব", "ভ্যাট"], s: "৪–৮ সপ্তাহ" },
      { id: "pos", t: "Plivix POS", d: "দোকান ও একাধিক আউটলেটের জন্য দ্রুত বিলিং।", tags: ["অফলাইন", "বারকোড", "পেমেন্ট"], s: "১–২ সপ্তাহ" },
      { id: "hr", t: "Plivix HR", d: "হাজিরা, ছুটি ও পে-স্লিপসহ বেতন।", tags: ["হাজিরা", "বেতন", "ছুটি"], s: "২–৪ সপ্তাহ" },
      { id: "store", t: "Plivix Store", d: "অনলাইন শপ, স্টক আপনার ERP-এর সাথে যুক্ত।", tags: ["ই-কমার্স", "ক্যাশ অন ডেলিভারি", "কুরিয়ার"], s: "২–৪ সপ্তাহ" },
    ],
  },
  stats: { eyebrow: "সংখ্যায়" },
  testimonials: { eyebrow: "ক্লায়েন্টরা যা বলেন" },
  pricing: {
    eyebrow: "মূল্য",
    title: "শুরুর মূল্য স্পষ্ট।",
    lead: "বাজেট ঠিক করার জন্য শুরুর মূল্য। চূড়ান্ত কোটেশন লিখিতভাবে।",
    note: "ডলারে, হোস্টিং ও লাইসেন্স বাদে। ইনভয়েস ডলার বা আপনার স্থানীয় মুদ্রায়; স্থানীয় অঙ্ক আনুমানিক।",
    support: "মাসিক সাপোর্ট ও রক্ষণাবেক্ষণ প্ল্যান শুরু $১৫০ থেকে।",
    cta: "এই কোটেশন চাই",
    contact: "কথা বলুন",
    perProject: "এককালীন প্রজেক্ট",
    pageTitle: "সফটওয়্যারের মূল্য",
    pageLead: "ওয়েবসাইট, অ্যাপ, ERP সিস্টেম ও কাস্টম সফটওয়্যারের শুরুর মূল্য।",
    compareTitle: "সবসময় যা অন্তর্ভুক্ত",
    included: [
      "লিখিত স্কোপ ও নির্দিষ্ট মূল্য",
      "সোর্স কোড ও ডকুমেন্টেশন হস্তান্তর",
      "মোবাইলে সুন্দরভাবে চলে এমন রেসপন্সিভ ডিজাইন",
      "নিরাপত্তার মৌলিক ব্যবস্থা ও দৈনিক ব্যাকআপ",
      "আপনার টিমের জন্য প্রশিক্ষণ",
      "লঞ্চের পর বাগ-ফিক্স ওয়ারেন্টি",
    ],
  },
  faq: {
    eyebrow: "প্রশ্ন",
    title: "আমাদের নেওয়ার আগে মানুষ যা জানতে চান।",
    stillTitle: "এখনও নিশ্চিত নন?",
    stillText: "লিখুন। একজন সিনিয়র ইঞ্জিনিয়ার উত্তর দেবেন।",
  },
  cta: {
    eyebrow: "চলুন বানাই",
    l1: "মাথায় কোনো",
    l2: "প্রজেক্ট আছে?",
    text: "কী ঠিক করতে চান জানান। এক কর্মদিবসের মধ্যে উত্তর দিই।",
    button: "প্রজেক্ট শুরু করুন",
  },
  footer: {
    sitemap: "সাইটম্যাপ",
    services: "সেবা",
    social: "সোশ্যাল",
    contact: "যোগাযোগ",
    avail: "নতুন প্রজেক্ট নিচ্ছি",
    rights: "প্লিভিক্স টেকনোলজিস। সর্বস্বত্ব সংরক্ষিত।",
    tagline: "বিশ্বজুড়ে প্রতিষ্ঠানের জন্য ERP, ওয়েব, মোবাইল ও AI সফটওয়্যার।",
    reg: "সারা বিশ্বের ক্লায়েন্টদের সেবা দিই।",
    links: {
      erp: "ERP সিস্টেম",
      web: "ওয়েব প্ল্যাটফর্ম",
      app: "মোবাইল অ্যাপ",
      ai: "AI অটোমেশন",
      data: "ডেটা ও অ্যানালিটিক্স",
      pricing: "মূল্য",
    },
  },
  menu: {
    blurb: "প্লিভিক্স টেকনোলজিস বিশ্বজুড়ে প্রতিষ্ঠানের জন্য ERP, ওয়েব, মোবাইল ও AI সফটওয়্যার বানায়।",
  },
  contact: {
    eyebrow: "যোগাযোগ",
    h1a: "আপনি কী",
    h1b: "বানাতে",
    lead: "এক কর্মদিবসের মধ্যে আমরা উত্তর দিই। যা জানেন লিখুন, বাকিটা আমরা বুঝে নেব।",
    name: "নাম",
    email: "ইমেইল",
    phone: "ফোন / হোয়াটসঅ্যাপ (ঐচ্ছিক)",
    company: "কোম্পানি (ঐচ্ছিক)",
    service: "আপনার কী দরকার?",
    select: "— বেছে নিন —",
    budget: "বাজেটের পরিসর",
    budgetOpts: ["$২,০০০ এর কম", "$২,০০০ – $৬,০০০", "$৬,০০০ – $১৫,০০০", "$১৫,০০০+", "এখনও নিশ্চিত নই"],
    message: "আপনার প্রজেক্ট সম্পর্কে লিখুন",
    placeholder: "কী বানাতে চান? কত সময়ের মধ্যে? বিশেষ কোনো শর্ত আছে?",
    send: "বার্তা পাঠান",
    sending: "পাঠানো হচ্ছে…",
    sent: "বার্তা পাঠানো হয়েছে।",
    sentText: "এক কর্মদিবসের মধ্যে আমরা যোগাযোগ করব।",
    error: "কিছু একটা ভুল হয়েছে। অনুগ্রহ করে সরাসরি ইমেইল করুন।",
    direct: "সরাসরি",
    hours: "সময়",
    location: "অবস্থান",
    next: "এরপর কী হবে",
    steps: [
      "এক কর্মদিবসের মধ্যে পরিচিতি কল।",
      "৩–৫ দিনের মধ্যে স্কোপ ডকুমেন্ট ও প্রজেক্ট পরিকল্পনা।",
      "মানানসই হলে সপ্তাহের মধ্যেই কাজ শুরু।",
    ],
    serviceOpts: [
      "ERP / বিজনেস সিস্টেম",
      "ওয়েবসাইট",
      "ওয়েব অ্যাপ্লিকেশন",
      "মোবাইল অ্যাপ",
      "AI অটোমেশন",
      "ডেটা ও অ্যানালিটিক্স",
      "অন্য কিছু",
    ],
  },
  glance: {
    eyebrow: "এক নজরে",
    title: "সংক্ষেপে প্লিভিক্স টেকনোলজিস",
    rows: [
      ["আমরা কী করি", "কাস্টম ERP সিস্টেম, ওয়েব প্ল্যাটফর্ম, মোবাইল অ্যাপ ও AI অটোমেশন।"],
      ["অবস্থান", "রিমোট টিম, সারা বিশ্বের ক্লায়েন্টদের সেবা দিই।"],
      ["কাদের জন্য", "যেসব বর্ধিষ্ণু প্রতিষ্ঠান স্প্রেডশিট ও বিচ্ছিন্ন টুল ছাড়িয়ে এগিয়ে গেছে।"],
      ["মূল্য কীভাবে", "লিখিত নির্দিষ্ট মূল্যের কোটেশন। ওয়েবসাইট $১,৫০০ থেকে, অ্যাপ $৬,০০০ থেকে, ERP $১২,০০০ থেকে।"],
      ["ভাষা", "ইংরেজি, বাংলা, আরবি ও চীনা: আপনার স্ক্রিন, ইনভয়েস ও রিপোর্ট।"],
      ["যোগাযোগ", "contact@plivix-tech.com। এক কর্মদিবসের মধ্যে উত্তর দিই।"],
    ],
  },
  legal: {
    privacy: "গোপনীয়তা নীতি",
    terms: "সেবার শর্তাবলি",
    updated: "সর্বশেষ হালনাগাদ: নভেম্বর ২০২৬",
  },
  notFound: { title: "পেজ পাওয়া যায়নি", text: "আপনি যে পেজটি খুঁজছেন সেটি নেই অথবা সরানো হয়েছে।", home: "হোমে ফিরুন" },
  pages: {
    portfolio: {
      eyebrow: "বাছাই করা কাজ",
      h1a: "আমাদের তৈরি",
      h1b: "সিস্টেমসমূহ",
      lead: "ওয়েব, মোবাইল, AI ও ডেটা নিয়ে সাম্প্রতিক কাজ।",
    },
    project: {
      caseStudy: "কেস স্টাডি",
      open: "প্রজেক্টের লিংক খুলুন",
      media: "প্রজেক্টের ছবি ও ভিডিও",
      external: "বাইরের মিডিয়া",
      client: "ক্লায়েন্ট",
      year: "সাল",
      stack: "প্রযুক্তি",
      next: "পরবর্তী",
      link: "প্রজেক্টের লিংক",
    },
    services: {
      eyebrow: "সেবা",
      h1a: "আমরা যা",
      h1b: "বানাই",
      lead: "ERP, ওয়েব, মোবাইল, AI ও ডেটা — একই অভিজ্ঞ টিম।",
      all: "সব",
      discuss: "এই সেবা নিয়ে কথা বলুন",
      learnMore: "বিস্তারিত",
    },
    about: {
      eyebrow: "আমাদের সম্পর্কে",
      h1a: "ছোট টিম,",
      h1b: "যত্নশীল",
      h1c: "কাজ।",
      lead: "সারা বিশ্বের ক্লায়েন্টদের জন্য ERP, ওয়েব, মোবাইল ও AI সিস্টেম বানানো একটি সফটওয়্যার কোম্পানি।",
      brand: {
        eyebrow: "ব্র্যান্ডের গল্প",
        title: "Plivix নামের অর্থ",
        body: "নামটি দুটি ধারণার মিলন। PLI আমাদের কাজের ধরন, VIX আমাদের লক্ষ্য।",
        parts: [
          { k: "PLI", t: "অগ্রগতি, যুক্তি ও উদ্ভাবন", d: "আমাদের প্রতিটি সিস্টেমে ধারাবাহিক অগ্রগতি, স্পষ্ট যুক্তি ও নতুন ভাবনা।" },
          { k: "VIX", t: "দূরদৃষ্টি, বুদ্ধিমত্তা ও X", d: "স্পষ্ট দূরদৃষ্টি, বুদ্ধিমান সফটওয়্যার, আর X — সামনের অসীম সম্ভাবনা।" },
        ],
        motto: "যুক্তির পথে অগ্রগতি, দূরদৃষ্টির পথে উদ্ভাবন।",
      },
      howEyebrow: "আমাদের কাজের ধরন",
      valuesA: "যে নীতিতে",
      valuesB: "আমরা কাজ করি",
      values: [
        { title: "কম প্রজেক্ট, সঠিকভাবে", body: "প্রতিটি প্রজেক্টে অভিজ্ঞদের মনোযোগ। প্রতিটি পরিবর্তন রিভিউ করা।" },
        { title: "স্লাইড নয়, চালু সফটওয়্যার", body: "চালু হওয়ার পর কী কাজে লাগে, সেটাই বিচার।" },
        { title: "যাচাইযোগ্য মান", body: "দ্রুত, সবার জন্য ব্যবহারযোগ্য, মনিটর করা। সংখ্যা শেয়ার করি।" },
        { title: "সীমার মধ্যে AI", body: "প্রথম দিন থেকেই পরীক্ষিত, লগ করা ও খরচ নিয়ন্ত্রিত।" },
      ],
      timelineEyebrow: "যাত্রাপথ",
      timeline: [
        { year: "২০২২", event: "যাত্রা শুরু। প্রথম প্রোডাকশন প্রজেক্ট ৮ সপ্তাহে সম্পন্ন।" },
        { year: "২০২৩", event: "ওয়েব, মোবাইল ও মেশিন লার্নিংয়ে টিম বেড়ে পাঁচজন ইঞ্জিনিয়ার।" },
        { year: "২০২৪", event: "AI অটোমেশনের কাজ শুরু; ৯টি স্বয়ংক্রিয় ওয়ার্কফ্লো প্রোডাকশনে।" },
        { year: "২০২৫", event: "ডেটা ও অ্যানালিটিক্সের কাজ শুরু; ৪০টিরও বেশি সিস্টেম সম্পন্ন।" },
        { year: "২০২৬", event: "কোম্পানি নিবন্ধন; ERP ও বিজনেস সফটওয়্যার যোগ।" },
      ],
      teamEyebrow: "টিম",
      teamA: "কাজের পেছনের",
      teamB: "মানুষেরা",
      teamLead: "ছোট, অভিজ্ঞ টিম। যারা আপনার সিস্টেম বানায়, তাদের সাথেই সরাসরি কথা বলবেন।",
      ctaTitle: "আমাদের সাথে কাজ করতে চান?",
    },
    careers: {
      eyebrow: "ক্যারিয়ার",
      h1a: "বানিয়ে",
      h1b: "শিখুন",
      lead: "আসল ক্লায়েন্ট প্রজেক্ট, প্রোডাকশন কোড, অভিজ্ঞ মেন্টর।",
      none: "এই মুহূর্তে কোনো পদ খালি নেই। পরে আবার দেখুন।",
      apply: "আবেদন করুন",
    },
  },
  loader: { loading: "লোড হচ্ছে" },
  theme: { system: "সিস্টেম", light: "লাইট", dark: "ডার্ক", label: "থিম" },
  sticky: { talk: "ফ্রি কোটেশন নিন" },
  loc: {
    tagline: "সারা বিশ্বের ক্লায়েন্টদের সেবা দিই",
    bd: "",
    pk: "",
    phone: "ফোন",
    hours: "রবি – বৃহস্পতি · সকাল ৯টা – সন্ধ্যা ৬টা ",
  },
};

export const dictionaries = { en, bn, ar, zh };
