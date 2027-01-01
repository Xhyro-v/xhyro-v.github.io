/* PM-0001 — language-neutral data. Single source for stack, projects,
   credentials, contacts; consumed by both locales and all four views. */
"use strict";

const BUILD = {
  version: "1.0.0",
  commit: "03bab96",
  stamp: "2027-01-01T02:15:00+07:00",
  date: "2027-01-01",
  memo: "PM-0001"
};

const IDENTITY = {
  name: "Naufal Azhar",
  handle: "Xhyro-v",
  role: "Backend dev",
  location: "Indonesia",
  repo: "https://github.com/Xhyro-v",
  email: "naufal.azhar.dev@gmail.com",
  focus: [
    "focus.1", "focus.2", "focus.3"
  ]
};

/* Stack: original order, one appearance each, grouped by function. */
const STACK = [
  { key: "grp.languages",  items: ["Python", "JavaScript"] },
  { key: "grp.framework",  items: ["FastAPI"] },
  { key: "grp.markup",     items: ["HTML5", "CSS3"] },
  { key: "grp.storage",    items: ["SQLite", "PostgreSQL"] },
  { key: "grp.tooling",    items: ["Git", "GitHub"] },
  { key: "grp.deployment", items: ["Railway", "Netlify"] }
];

/* Projects, original order. Technology labels verbatim from source. */
const PROJECTS = [
  {
    id: "1.1", slug: "desa-kita",
    title: "Desa Kita",
    category: "WEB APPLICATION / FASTAPI",
    tags: ["FastAPI", "Python", "SQLite", "HTML/CSS"],
    repo: "https://github.com/Xhyro-v/Desa-Kita.git",
    diagram: [
      "┌──────────────┐        ┌──────────────┐        ┌──────────────┐",
      "│  HTML / CSS  │──HTTP──▶│    FastAPI   │───SQL──▶│    SQLite    │",
      "│   (client)   │        │   (Python)   │        │   (storage)  │",
      "└──────────────┘        └──────────────┘        └──────────────┘"
    ]
  },
  {
    id: "1.2", slug: "mini-market-insight",
    title: "Mini Market Insight",
    category: "CLI UTILITY / FINANCE",
    tags: ["Python", "CLI", "JWT", "Rest API"],
    repo: "https://github.com/Xhyro-v/Mini-Market-Insight",
    diagram: [
      "┌──────────────┐         ┌──────────────┐         ┌──────────────┐",
      "│  Python CLI  │──auth──▶│     JWT      │──calls─▶│   Rest API   │",
      "│   (client)   │         │   (token)    │         │   (market)   │",
      "└──────────────┘         └──────────────┘         └──────────────┘"
    ]
  },
  {
    id: "1.3", slug: "mini-school-system",
    title: "Mini School System",
    category: "CLI SYSTEM / EDUCATION",
    tags: ["Python", "CLI", "Data Logic"],
    repo: "https://github.com/Xhyro-v/School-System-cli",
    diagram: [
      "┌──────────────┐         ┌──────────────┐",
      "│  Python CLI  │───────▶ │  Data Logic  │",
      "│   (client)   │         │ (grading)    │",
      "└──────────────┘         └──────────────┘"
    ]
  }
];

/* Credentials, original order. Verification URLs verbatim from source
   (the JavaScript one duplicates the Web one — see Errata). */
const CREDENTIALS = [
  { title: "Web Development", issuer: "Dicoding Academy", year: "2026",
    url: "https://www.dicoding.com/certificates/NVP7NG40OZR0",
    img: "assets/Course-Web-Dicoding-0.png" },
  { title: "Python Fundamental", issuer: "Dicoding Academy", year: "2025",
    url: "https://www.dicoding.com/certificates/2VX35Q0O3PYQ",
    img: "assets/Course-Python-Dicoding-0.png" },
  { title: "Python Developer", issuer: "SoloLearn", year: "2025",
    url: "https://api2.sololearn.com/v2/certificates/CC-77NHTE87/image/png?t=639042397936649110",
    img: "assets/Sololearn-Naufal.png" },
  { title: "JavaScript Fundamental", issuer: "Dicoding Academy", year: "2026",
    url: "https://www.dicoding.com/certificates/NVP7NG40OZR0",
    img: "assets/Course-JavaScript-Dicoding.png" }
];

/* Errata entries and changelog, original order. Text lives in i18n. */
const ERRATA = [
  { id: "E-1", key: "err.1" },
  { id: "E-2", key: "err.2" }
];
const CHANGELOG = [
  { id: "C-1", key: "chg.1" },
  { id: "C-2", key: "chg.2" },
  { id: "C-3", key: "chg.3" },
  { id: "C-4", key: "chg.4" }
];
const PRINCIPLES = [
  { id: "P-1", key: "prn.1" }
];

/* Work contacts, from source. LinkedIn URI kept verbatim (see Errata). */
const CONTACTS = [
  { key: "ct.email", value: "naufal.azhar.dev@gmail.com", href: "mailto:naufal.azhar.dev@gmail.com", external: false },
  { key: "ct.whatsapp", value: "+62 838-6788-4439", href: "https://wa.me/6283867884439", external: true },
  { key: "ct.github", value: "github.com/Xhyro-v", href: "https://github.com/Xhyro-v", external: true },
  { key: "ct.linkedin", value: "linkedin.com/in/naufal-azhar-839149313", href: "https://www.linkedin.com/in/naufal-azhar-839149313", external: true },
  { key: "ct.dicoding", value: "dicoding.com/users/naufal_azhar1231", href: "https://www.dicoding.com/users/naufal_azhar1231", external: true }
];

/* Old-site anchors kept alive, mapped to new permalinks. */
const OLD_ANCHORS = {
  "#about": "#memo-head",
  "#stack": "#section-2",
  "#projects": "#section-1",
  "#certifications": "#section-3",
  "#contact": "#section-4"
};
