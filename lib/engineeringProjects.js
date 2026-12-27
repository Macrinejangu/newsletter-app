// Portfolio project audit, December 2026. Team work and demo boundaries are explicit.
export const engineeringProjects = [
  {
    "num": "weza",
    "category": "Software Engineering",
    "title": "Weza Wi-Fi Billing",
    "desc": "A capstone billing and connectivity platform for a community Wi-Fi provider in Mathare: from M-Pesa checkout to network activation and operator visibility.",
    "tags": [
      "React",
      "FastAPI",
      "PostgreSQL",
      "M-Pesa"
    ],
    "role": "Moringa capstone · Full-stack developer & Scrum Master · 6-person team",
    "status": "Capstone prototype",
    "flow": [
      "Customer checkout",
      "Payment callback",
      "Activation & operator dashboard"
    ],
    "problem": "A community Wi-Fi provider needed a more reliable path from paid internet access to actual connectivity, with a way for operators to identify failed activations.",
    "what": [
      "Built a payment callback replay tool and regression tests so payment recovery failures could be reproduced independently of live M-Pesa callbacks.",
      "Added coverage for a missing payment timestamp, documented the recovery fallback, and contributed to concurrent fulfilment test cleanup.",
      "Wired operator dashboard views to recorded activation failures and helped coordinate the team’s sprint work."
    ],
    "outcome": "The team built two React portals and a shared FastAPI backend, with payment and router integrations and mock/router-lab modes for testing. This is a capstone implementation; production adoption and customer outcomes are not asserted.",
    "testing": "Payment callback replay, missing-timestamp regression coverage, concurrent fulfilment checks, and isolated mock/router-lab testing.",
    "reflection": "Connectivity is the actual outcome. A successful payment alone is not enough; a failed activation needs a visible recovery path.",
    "code": "https://github.com/Macrinejangu/weza-wifi-billing",
    "accent": "mint"
  },
  {
    "num": "verify",
    "category": "Software Engineering",
    "title": "VERIFY.AI — Influencer Authenticity Checker",
    "desc": "A React prototype that scores influencer engagement signals from a curated mock dataset, bringing marketing judgement into a transparent interface.",
    "tags": [
      "React",
      "JavaScript",
      "Vite",
      "Data scoring"
    ],
    "role": "Moringa team project · Frontend developer & project coordination",
    "status": "Mock-data prototype",
    "flow": [
      "Mock profile data",
      "Scoring logic",
      "Results & history"
    ],
    "problem": "Influencer vetting often relies on surface-level follower counts. The assignment explored how a set of engagement signals can produce a more understandable score without building a live data pipeline.",
    "what": [
      "Established the React/Vite scaffold, shared layout, routing, navigation and page shells.",
      "Implemented the account and error views, adjusted scoring and trust-label logic, and helped resolve component integration issues.",
      "Updated the project documentation and managed integration of team contributions."
    ],
    "outcome": "The team built a seven-screen, frontend-only interface with 50 mock profiles, history and a real client-side scoring function. It does not query social media APIs or verify real accounts.",
    "testing": "Repository includes lint configuration and CI checks; the mock-data boundary is explicit. No real-account accuracy claim.",
    "reflection": "Make the quality and origin of data visible. A score is useful only if the evidence and limitations are clear.",
    "live": "https://influencer-authenticity-checker.vercel.app/",
    "liveLabel": "View mock-data demo",
    "code": "https://github.com/Macrinejangu/Influencer-Authenticity-Checker",
    "accent": "lav"
  },
  {
    "num": "levelup",
    "category": "Software Engineering",
    "title": "LevelUp Finance",
    "desc": "A Python command-line personal finance tracker with budgets, RPG-style progress and a local Ollama coach.",
    "tags": [
      "Python",
      "SQLite",
      "OOP",
      "Ollama"
    ],
    "role": "Moringa Python/OOP group assignment · Backend & CLI contributor",
    "status": "Local CLI prototype",
    "flow": [
      "Transactions",
      "Budget & quest rules",
      "AI coaching"
    ],
    "problem": "A budgeting tracker can be repetitive. This project explores game-like feedback while ensuring that financial records and progress stay deterministic.",
    "what": [
      "Contributed to the account and transaction CLI, updated record keeping so balances reflect logged transactions, and handled existing account selection.",
      "Worked on player progression, SQLite schema and the local AI coach integration using Ollama.",
      "Documented setup and kept local database files out of version control."
    ],
    "outcome": "The team built an interactive terminal app with persistence, quests and coach narration. The AI receives a computed summary and cannot determine a score or change financial records.",
    "testing": "The repository includes Python test files covering the finance and game layers. The AI layer is kept separate from deterministic business logic.",
    "reflection": "AI is most useful when it explains reliable domain logic rather than becoming the source of truth for it.",
    "code": "https://github.com/Macrinejangu/LevelUp-Finance",
    "accent": "peach"
  },
  {
    "num": "inventory",
    "category": "Software Engineering",
    "title": "Inventory Management System",
    "desc": "A Flask REST API and CLI for retail stock, integrating barcode and name lookups with OpenFoodFacts.",
    "tags": [
      "Python",
      "Flask",
      "REST API",
      "OpenFoodFacts"
    ],
    "role": "Moringa individual backend project",
    "status": "Local API & CLI",
    "flow": [
      "Barcode or search",
      "OpenFoodFacts lookup",
      "Inventory API & CLI"
    ],
    "problem": "Retail inventory entry becomes repetitive when product information is already available from a public catalogue. The project combines product discovery with store-specific stock and pricing.",
    "what": [
      "Implemented inventory CRUD endpoints, input validation, and product import from OpenFoodFacts.",
      "Built command-line commands for search, import, list, update and delete.",
      "Added mocked external API tests, CRUD validation tests and setup documentation."
    ],
    "outcome": "A documented Flask API and CLI that support local inventory operations and external product lookup; API availability is required for live catalogue queries.",
    "testing": "Test coverage includes validation, CRUD, application isolation, CLI behavior and mocked external calls.",
    "reflection": "Validate external data and store-specific input separately so an unreliable third-party service cannot corrupt inventory records.",
    "code": "https://github.com/Macrinejangu/Inventory-Management-System-",
    "accent": "sky"
  },
  {
    "num": "private-notes",
    "category": "Software Engineering",
    "title": "Private Notes API",
    "desc": "An authenticated Flask backend for user-owned notes, with password hashing, pagination, migrations and CSRF protection.",
    "tags": [
      "Python",
      "Flask",
      "SQLAlchemy",
      "Security"
    ],
    "role": "Moringa individual backend project",
    "status": "Local API & tests",
    "flow": [
      "Session authentication",
      "Ownership checks",
      "Private notes CRUD"
    ],
    "problem": "A multi-user productivity app must ensure that a session grants access only to the authenticated user's data.",
    "what": [
      "Implemented user models, password hashing, session authentication, user-owned notes and pagination.",
      "Configured migrations and seed data for local demonstrations.",
      "Added CSRF protection, security regression tests and authentication/API documentation."
    ],
    "outcome": "A local backend that separates user ownership and authentication from note operations, with security checks exercised in tests. Not presented as a production-hosted service.",
    "testing": "Authentication, ownership, pagination and CSRF-related cases are represented in repository tests.",
    "reflection": "Access control should be tested as a first-class requirement, not treated as a UI setting.",
    "code": "https://github.com/Macrinejangu/Flask-Backend--Productivity-App",
    "accent": "mint"
  }
];

export const engineeringArchive = [
  {
    "num": "fielding",
    "title": "Fielding & Co. Project Showcase",
    "desc": "A React single-page application with searchable project cards, validated project submission and derived state.",
    "tags": [
      "React",
      "Vite",
      "State management",
      "Vitest"
    ],
    "role": "Individual coursework",
    "code": "https://github.com/Macrinejangu/Personal-Project-Showcase",
    "accent": "lav"
  },
  {
    "num": "wordly",
    "title": "Wordly Dictionary",
    "desc": "A JavaScript dictionary search with a public Dictionary API, input validation and error handling.",
    "tags": [
      "JavaScript",
      "REST API",
      "HTML/CSS"
    ],
    "role": "Summative lab",
    "code": "https://github.com/Macrinejangu/Wordly-Summative-Lab",
    "accent": "sky"
  },
  {
    "num": "group4",
    "title": "Group 4 Portfolio",
    "desc": "A responsive multi-page React portfolio; my contributions included app scaffolding, navigation routing and layout styling.",
    "tags": [
      "React",
      "Vite",
      "Navigation"
    ],
    "role": "Team coursework",
    "code": "https://github.com/Macrinejangu/Group4_Portfolio",
    "accent": "mint"
  },
  {
    "num": "blog",
    "title": "React Blog Lab",
    "desc": "A component-based personal blog practicing props, rendering lists and basic tests.",
    "tags": [
      "React",
      "JSX",
      "Props"
    ],
    "role": "Coursework",
    "code": "https://github.com/Macrinejangu/BlogLab",
    "accent": "peach"
  },
  {
    "num": "akan",
    "title": "Akan Name Generator",
    "desc": "A date-based name generator inspired by Akan naming traditions, with an interactive input form.",
    "tags": [
      "JavaScript",
      "HTML/CSS"
    ],
    "role": "Frontend foundations",
    "code": "https://github.com/Macrinejangu/Akan-Name-Generator",
    "accent": "lav"
  },
  {
    "num": "shutter",
    "title": "Shutter Souls Photography",
    "desc": "A responsive, minimalist photography portfolio built with semantic HTML and CSS.",
    "tags": [
      "HTML/CSS",
      "Responsive design"
    ],
    "role": "Frontend foundations",
    "code": "https://github.com/Macrinejangu/Photography-Website",
    "accent": "sky"
  },
  {
    "num": "sankofa",
    "title": "The Style Sankofa",
    "desc": "A static fashion and styling website exploring brand identity, navigation and visual presentation.",
    "tags": [
      "HTML/CSS",
      "Web design"
    ],
    "role": "Frontend foundations",
    "code": "https://github.com/Macrinejangu/fashion-styling-site",
    "accent": "peach"
  },
  {
    "num": "tribute",
    "title": "General Francis Ogolla Tribute",
    "desc": "A semantic HTML tribute page with structured headings, imagery and biographical content.",
    "tags": [
      "HTML",
      "Semantic markup"
    ],
    "role": "Frontend foundations",
    "code": "https://github.com/Macrinejangu/gen-ogolla-tribute",
    "accent": "mint"
  },
  {
    "num": "aiwiki",
    "title": "Artificial Intelligence Wiki",
    "desc": "A Wikipedia-style article with semantic content sections and anchor navigation.",
    "tags": [
      "HTML",
      "Documentation"
    ],
    "role": "Frontend foundations",
    "code": "https://github.com/Macrinejangu/ai-wiki-page",
    "accent": "lav"
  },
  {
    "num": "google",
    "title": "Google Homepage Layout",
    "desc": "A static UI reproduction for practicing CSS layout and styling; not a functional search engine.",
    "tags": [
      "HTML/CSS",
      "Layout"
    ],
    "role": "Frontend exercise",
    "code": "https://github.com/Macrinejangu/google-homepage-clone",
    "accent": "sky"
  },
  {
    "num": "youtube",
    "title": "YouTube Video Page Layout",
    "desc": "A responsive layout exercise that recreates a video watch page with an embedded player.",
    "tags": [
      "HTML/CSS",
      "Responsive design"
    ],
    "role": "Frontend exercise",
    "code": "https://github.com/Macrinejangu/youtube-video-page",
    "accent": "peach"
  }
];
