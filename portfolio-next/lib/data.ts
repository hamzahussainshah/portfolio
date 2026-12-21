export const SITE = {
  name: "Hamza Hussain Shah",
  role: "Software Engineer · Mobile Application Developer · Flutter & Full-Stack",
  email: "hamzahussainshaah@gmail.com",
  whatsapp: "https://wa.me/966537693643",
  github: "https://github.com/hamzahussainshah",
  linkedin: "https://www.linkedin.com/in/hamza-hussain-shah",
  url: "https://portfolio-eight-delta-3irpgtcq7e.vercel.app",
  description:
    "Flutter developer building and shipping iOS & Android apps with Provider, Riverpod and Stacked, backed by Firebase, Node.js Cloud Functions and REST APIs. Also React Native and React.",
} as const;

export type Skill = {
  icon: string;
  name: string;
  desc: string;
};

export type SkillGroup = {
  id: string;
  label: string;
  caption: string;
  items: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "mobile",
    label: "Mobile Development",
    caption: "Cross-platform iOS & Android — built to scale.",
    items: [
      { icon: "⚡", name: "Flutter & Dart", desc: "Production iOS & Android apps, from Figma to App Store and Google Play release." },
      { icon: "🧠", name: "State Management", desc: "Provider, Riverpod, Stacked (MVVM) and GetX in Flutter; Redux Toolkit in React Native." },
      { icon: "⚛", name: "React Native", desc: "Expo and React Native CLI apps for enterprise clients, with Redux Toolkit and REST APIs." },
      { icon: "📱", name: "Native iOS / Android", desc: "Platform channels, native modules and store-ready release builds." },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & Backend",
    caption: "Serverless, real-time, production-grade infrastructure.",
    items: [
      { icon: "🔥", name: "Firebase Suite", desc: "Auth, Firestore, Cloud Functions, FCM, Storage — full backend in days, not months." },
      { icon: "🟩", name: "Node.js Cloud Functions", desc: "TypeScript functions that proxy third-party REST APIs, keep keys off the device and push FCM alerts." },
      { icon: "🔑", name: "REST APIs & Auth", desc: "REST integration, token auth, OTP, Google / Apple sign-in and secure storage of credentials." },
      { icon: "📡", name: "Real-time Systems", desc: "Live data sync, presence and chat using Firestore listeners & WebSockets." },
    ],
  },
  {
    id: "integrations",
    label: "SDKs & Integrations",
    caption: "Plug-in the services your product actually needs.",
    items: [
      { icon: "🔐", name: "Social Auth & SDKs", desc: "Google, Facebook, Apple, TikTok login & sharing flows." },
      { icon: "💳", name: "Payments", desc: "Stripe, in-app purchases (App Store / Play Billing) and subscription handling." },
      { icon: "📊", name: "Analytics", desc: "Firebase Analytics, Mixpanel — funnels, retention and event tracking." },
      { icon: "🔔", name: "Push Notifications", desc: "FCM, OneSignal — segmented campaigns and silent background pushes." },
    ],
  },
  {
    id: "ai",
    label: "AI & Modern Features",
    caption: "The features clients are actually paying for in 2026.",
    items: [
      { icon: "🤖", name: "LLM Integration", desc: "OpenAI, Anthropic Claude and Gemini APIs wired into mobile apps with streaming, function calling & memory." },
      { icon: "🗣", name: "Voice & Speech", desc: "Speech-to-text, text-to-speech and voice agents — hands-free flows users actually enjoy." },
      { icon: "🖼", name: "AI Image & Vision", desc: "Image generation, background removal, OCR and on-device vision with TensorFlow Lite / ML Kit." },
      { icon: "💬", name: "Chat & Real-time", desc: "AI chatbots, smart assistants and live messaging powered by Firestore and WebSockets." },
    ],
  },
  {
    id: "performance",
    label: "Quality, Offline & Performance",
    caption: "Apps that keep working on a slow connection, and keep working after release.",
    items: [
      { icon: "📶", name: "Offline-first", desc: "Local data with SQLite / Drift and Hive; subscriptions and content that survive no-network and reconnect cleanly." },
      { icon: "🧪", name: "Automated Testing", desc: "Unit, widget and golden tests — e.g. 58 tests with an end-to-end flow in Home Memory." },
      { icon: "🚀", name: "Performance Tuning", desc: "Cut startup time, smooth jank, shrink bundle size, profile builds." },
      { icon: "🐛", name: "Production Debugging", desc: "Crashlytics-driven fixes for crashes, race conditions and prod-only bugs." },
    ],
  },
  {
    id: "speed",
    label: "Rapid Development",
    caption: "Ship fast without shipping a mess.",
    items: [
      { icon: "⏱", name: "MVP in Weeks", desc: "From idea to App Store / Play Store in 2–6 weeks, fully functional." },
      { icon: "🤖", name: "AI-Assisted Workflow", desc: "Use AI tools to move faster — reviewed and hardened by a real engineer." },
      { icon: "🧩", name: "Prototype → Production", desc: "Take Figma designs or rough demos and turn them into shippable apps." },
      { icon: "🎨", name: "UI / UX from Figma", desc: "Pixel-perfect implementation with attention to spacing, motion and feel." },
    ],
  },
];

// Flat list kept for backwards compatibility with anything else that imports it.
export const skills: Skill[] = skillGroups.flatMap((g) => g.items);

export type ShowcaseKind = "phones" | "wide" | "single";
export type AccentKey = "teal" | "orange" | "purple" | "pink" | "red" | "yellow" | "blue";

export type Project = {
  num: string;
  kind: string;
  title: string;
  description: string;
  tags: string[];
  accent: AccentKey;
  showcase: ShowcaseKind;
  images: { src: string; alt: string }[];
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    num: "01",
    kind: "Flutter App · Live on both stores",
    title: "Calmo — Bedtime Stories",
    description:
      "A bedtime story app for kids that I designed, built and released on the App Store and Google Play. Narrated and animated stories with background audio, a 5-language UI including Arabic, sleep sounds, a night light and home-screen widgets. Subscriptions run on StoreKit and Play Billing and keep working offline.",
    tags: ["Flutter", "Provider", "Firebase", "In-App Purchases"],
    accent: "yellow",
    showcase: "phones",
    images: [
      { src: "/images/calmo_animated.jpeg", alt: "Calmo animated stories" },
      { src: "/images/calmo_stories.jpeg", alt: "Calmo home screen with bedtime stories" },
      { src: "/images/calmo_readalong.jpeg", alt: "Calmo read-along mode" },
    ],
    links: [
      { label: "App Store", href: "https://apps.apple.com/app/id6762999138" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.dreamnight.dreamnight" },
    ],
  },
  {
    num: "02",
    kind: "Flutter App · Live on the App Store",
    title: "Lost and Found — Find & Return",
    description:
      "A community app for getting lost things back, which I built end to end and released on the App Store. Post a lost or found item with photos and a map pin, browse nearby items with filters, get possible-match alerts and chat in the app to arrange the return. Node.js Cloud Functions on Firestore triggers send push notifications for messages, alerts and reports; blocking, reporting and admin review keep it safe. Translated into 20 languages, including Arabic, with unit, golden and integration tests.",
    tags: ["Flutter", "Stacked", "Firebase", "Cloud Functions"],
    accent: "blue",
    showcase: "phones",
    images: [
      { src: "/images/lostfound_home.jpeg", alt: "Lost and Found home feed of nearby items" },
      { src: "/images/lostfound_details.jpeg", alt: "Lost and Found item details with map" },
      { src: "/images/lostfound_chat.jpeg", alt: "Lost and Found in-app chat to return an item" },
    ],
    links: [
      { label: "App Store", href: "https://apps.apple.com/app/id6832242985" },
      { label: "Website", href: "https://lost-and-found-86d57.web.app/" },
    ],
  },
  {
    num: "03",
    kind: "Flutter App",
    title: "Munich Motor Works",
    description:
      "A premium automotive services app for booking appointments, partner management, and real-time car recovery. Clean teal UI with a rich feature set for luxury car owners.",
    tags: ["Flutter", "Firebase", "Stacked CLI"],
    accent: "teal",
    showcase: "phones",
    images: [
      { src: "/images/munich_1.jpeg", alt: "Munich Motor Works Home" },
      { src: "/images/WhatsApp_Image_2026-05-01_at_16.14.12.jpeg", alt: "Munich Motor Works Support" },
      { src: "/images/WhatsApp_Image_2026-05-01_at_16.14.13.jpeg", alt: "Munich Motor Works Menu" },
    ],
  },
  {
    num: "04",
    kind: "Flutter App",
    title: "PayPause",
    description:
      "A smart personal finance app with impulse-pause technology, salary-cycle budgeting, savings goals and SMS-based expense import. Designed to make you spend smarter.",
    tags: ["Flutter", "Firebase", "FinTech"],
    accent: "orange",
    showcase: "phones",
    images: [
      { src: "/images/WhatsApp_Image_2026-05-01_at_16.16.54.jpeg", alt: "PayPause Home" },
      { src: "/images/paypause_2.jpeg", alt: "PayPause Add Expense" },
      { src: "/images/PayPause.jpeg", alt: "PayPause Settings" },
    ],
  },
  {
    num: "05",
    kind: "Flutter App",
    title: "TouchifyMouse",
    description:
      "Turn your phone into a wireless, low-latency trackpad and keyboard for Mac & Windows. Features a full trackpad, media controls, keyboard emulation and audio mode.",
    tags: ["Flutter", "WebSocket", "Cross-platform"],
    accent: "purple",
    showcase: "wide",
    images: [
      { src: "/images/mobile-1-welcome.png", alt: "TouchifyMouse Welcome" },
      { src: "/images/mobile-3-trackpad.png", alt: "TouchifyMouse Trackpad" },
      { src: "/images/mobile-4-keyboard.png", alt: "TouchifyMouse Keyboard" },
      { src: "/images/mobile-5-media.png", alt: "TouchifyMouse Media" },
    ],
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.touchifymouse.app" },
      { label: "Microsoft Store", href: "https://apps.microsoft.com/detail/9N22ZQXBXW7H" },
      { label: "Website", href: "https://hamzahussainshah.github.io/touchifymouse/" },
    ],
  },
  {
    num: "06",
    kind: "Flutter App",
    title: "AuditionAid",
    description:
      "An AI-powered audition management app for actors. Track auditions by category (Film, TV, Theater, Commercial), manage your calendar, and get smart scheduling assistance via voice AI.",
    tags: ["Flutter", "AI / Voice", "Firebase"],
    accent: "pink",
    showcase: "phones",
    images: [
      { src: "/images/WhatsApp_Image_2026-05-01_at_16.28.18.jpeg", alt: "AuditionAid Splash" },
      { src: "/images/WhatsApp_Image_2026-05-01_at_16.28.17.jpeg", alt: "AuditionAid Home" },
      { src: "/images/WhatsApp_Image_2026-05-01_at_16.28.16.jpeg", alt: "AuditionAid Calendar" },
    ],
  },
  {
    num: "07",
    kind: "Flutter App",
    title: "Love Diet",
    description:
      "A couples wellness app where dieters and personal trainers team up to track weight, meals and progress together. Features shared agreements, a messenger, daily logs and a partner-driven motivation system.",
    tags: ["Flutter", "Firebase", "Health"],
    accent: "red",
    showcase: "phones",
    images: [
      { src: "/images/lovediet_splash.jpeg", alt: "Love Diet splash screen" },
      { src: "/images/lovediet_agreement.jpeg", alt: "Love Diet partner agreement" },
      { src: "/images/lovediet_dashboard.jpeg", alt: "Love Diet daily log dashboard" },
    ],
  },
  {
    num: "08",
    kind: "Flutter App",
    title: "Traiwel — Medical Tourism",
    description:
      "A medical tourism platform connecting patients with hospitals and doctors abroad. Browse hospitals, view detailed profiles with categories and pricing, and message case managers — all in one app.",
    tags: ["Flutter", "Firebase", "Healthcare"],
    accent: "purple",
    showcase: "phones",
    images: [
      { src: "/images/traiwel_login.jpeg", alt: "Traiwel login screen" },
      { src: "/images/traiwel_hospitals.jpeg", alt: "Traiwel hospital search" },
      { src: "/images/traiwel_details.jpeg", alt: "Traiwel hospital details" },
    ],
  },
  {
    num: "09",
    kind: "Flutter App",
    title: "Ringtek — Phone & PBX System",
    description:
      "A business telephony app with dial pad, extensions, address book, SMS, fax and detailed call reporting. Includes a live dashboard for call traffic analytics, ring groups and system management for enterprise workflows.",
    tags: ["Flutter", "VoIP", "Enterprise"],
    accent: "orange",
    showcase: "phones",
    images: [
      { src: "/images/ringtek_dial.png", alt: "Ringtek dial pad" },
      { src: "/images/ringtek_dashboard.jpeg", alt: "Ringtek call traffic dashboard" },
      { src: "/images/ringtek_reports.jpeg", alt: "Ringtek call reports" },
    ],
  },
  {
    num: "10",
    kind: "Flutter App",
    title: "Quizler — Trivia Quiz",
    description:
      "A timed trivia quiz game with leaderboards, score tracking and a polished football-themed UI. Players answer multiple-choice questions across categories — animals, food, history and more — all under the clock.",
    tags: ["Flutter", "Firebase", "Gaming"],
    accent: "yellow",
    showcase: "phones",
    images: [
      { src: "/images/quizler_home.jpeg", alt: "Quizler home screen" },
      { src: "/images/quizler_quiz.jpeg", alt: "Quizler timed question" },
      { src: "/images/quizler_score.jpeg", alt: "Quizler score round" },
    ],
  },
];

export const stats = [
  { num: "20", suffix: "+", label: "Apps Shipped" },
  { num: "3", suffix: "+", label: "Years Experience" },
  { num: "Flutter", suffix: " & React", label: "Core Stack" },
  { num: "Firebase", suffix: " · AI", label: "Backend & Integrations" },
];

export const highlights = [
  { label: "Primary Stack", value: "Flutter · Dart · Provider · Riverpod · Stacked (MVVM)" },
  { label: "Mobile Platforms", value: "iOS · Android · React Native (Expo)" },
  { label: "Backend", value: "Firebase · Node.js Cloud Functions (TypeScript) · REST APIs" },
  { label: "Data & Offline", value: "Firestore · SQLite / Drift · Hive · Redux Persist" },
  { label: "Quality", value: "Unit, widget & golden tests · Crashlytics" },
  { label: "Languages", value: "English · Arabic (RTL) UI · 5-language apps shipped" },
  { label: "AI Integrations", value: "OpenAI · Claude · Gemini · Voice & Vision APIs" },
  { label: "Web", value: "React · Next.js · TypeScript" },
  { label: "Tools", value: "Git · Figma · Postman · Xcode · Android Studio" },
];

export type Job = {
  company: string;
  role: string;
  period: string;
  place?: string;
  points: string[];
};

export const experience: Job[] = [
  {
    company: "GST — Abdel Hadi A. Al-Qahtani & Sons (AHQ)",
    role: "Mobile Application Developer",
    period: "Feb 2026 — Present",
    place: "Riyadh, Saudi Arabia",
    points: [
      "Build and maintain enterprise mobile apps in React Native and Flutter for clients in Saudi Arabia.",
      "FATS (fixed-asset tracking): built features for Zebra RFID and barcode scanning, state in Redux Toolkit persisted on the device, REST API integration, and an English / Arabic (RTL) interface.",
      "Join client requirement meetings and turn their feedback into change lists and releases.",
    ],
  },
  {
    company: "Petalnex Pvt Ltd",
    role: "Senior Flutter Developer",
    period: "Sep 2024 — Dec 2025",
    place: "Mansehra, KPK, Pakistan",
    points: [
      "Built client Flutter apps from Figma to release, with Firebase and REST API integration.",
    ],
  },
  {
    company: "DevEntia Tech",
    role: "Junior Flutter Developer",
    period: "May 2024 — Aug 2024",
    place: "Mansehra, KPK, Pakistan",
    points: [
      "Built UI for menu, ordering and reviews, with navigation designed for user satisfaction and retention.",
      "Used Firebase for secure user registration and data management; optimized features for performance across devices.",
    ],
  },
  {
    company: "DevEntia Tech",
    role: "Intern (Flutter Developer)",
    period: "Nov 2023 — Apr 2024",
    place: "Mansehra, KPK, Pakistan",
    points: [
      "Developed and maintained Flutter apps, including a hospital management system, a quiz app and an authenticator.",
      "Implemented UI/UX features with the design team, fixed bugs to improve performance, and took part in code reviews.",
    ],
  },
  {
    company: "COMSATS University",
    role: "BS Software Engineering",
    period: "Mar 2020 — Jan 2024",
    place: "Abbottabad, KPK, Pakistan",
    points: [],
  },
];

export type MiniProject = {
  title: string;
  kind: string;
  description: string;
  tags: string[];
};

// Apps without screenshots yet — shown as compact cards under the featured work.
export const moreProjects: MiniProject[] = [
  {
    title: "Arena Football",
    kind: "Flutter · Full-stack",
    description:
      "Live football scores and match alerts. A Node.js / TypeScript Cloud Functions backend calls the football REST API, caches results in Firestore and sends FCM alerts for goals, cards and kick-off — the API key never ships in the app.",
    tags: ["Flutter", "Riverpod", "Node.js", "Cloud Functions"],
  },
  {
    title: "Home Memory",
    kind: "Flutter · Offline-first",
    description:
      "Remember where you stored things: build a 3D dollhouse of your home, record what is in every drawer and box, then search and see the exact spot highlighted. Local SQLite with Drift and 58 automated tests.",
    tags: ["Flutter", "Riverpod", "Drift / SQLite", "Tests"],
  },
  {
    title: "Flowline",
    kind: "Flutter · FinTech",
    description:
      "Shared expenses with an audit trail no one can edit: every change is recorded, attributed, timestamped and sent to the group. QR group invites, deep links and push notifications.",
    tags: ["Flutter", "Firestore", "Cloud Functions", "FCM"],
  },
  {
    title: "FATS — Asset Tracking",
    kind: "React Native · GST",
    description:
      "Fixed-asset tracking for enterprise clients: scan assets with Zebra RFID and barcode readers, with state kept in Redux Toolkit and persisted on the device.",
    tags: ["React Native", "Redux Toolkit", "RFID / Barcode"],
  },
  {
    title: "Ilm Quest",
    kind: "Flutter · Education",
    description:
      "An Islamic knowledge quiz with a local SQLite question bank, audio, daily reminders, Google sign-in and leaderboards backed by Firebase.",
    tags: ["Flutter", "Stacked", "Firebase", "SQLite"],
  },
  {
    title: "SecureTrace",
    kind: "Flutter · Security",
    description:
      "Anti-theft phone tracking: battery-aware background GPS, a theft mode, location history on Google Maps, encrypted data and biometric lock.",
    tags: ["Flutter", "Firebase", "Google Maps", "Background"],
  },
  {
    title: "Talk & Translate",
    kind: "Flutter · AI / Voice",
    description:
      "Speak and translate: speech-to-text, text-to-speech and on-device ML Kit translation that keeps working without a connection.",
    tags: ["Flutter", "ML Kit", "Speech", "Hive"],
  },
  {
    title: "TVH Loyalty",
    kind: "Flutter · Retail",
    description:
      "A digital stamp card: customers collect stamps by QR code; admins allocate stamps, approve users, send offers and chat with customers.",
    tags: ["Flutter", "Firebase", "Cloud Functions", "QR"],
  },
  {
    title: "BookShare",
    kind: "Flutter · Marketplace",
    description: "Sell, buy, auction and donate books, with Firebase sign-in and a Firestore database.",
    tags: ["Flutter", "Firebase", "Firestore"],
  },
  {
    title: "Authenticator",
    kind: "Flutter · Security",
    description: "Cross-device login approval: UI plus API integration, with endpoints worked through in Postman.",
    tags: ["Flutter", "REST API"],
  },
  {
    title: "Food Ordering Apps",
    kind: "Flutter · Food",
    description:
      "Two food apps: menu, cart, ordering and reviews, with OTP sign-up and live menus loaded from the API.",
    tags: ["Flutter", "REST API", "Firebase"],
  },
  {
    title: "Visage Inventory",
    kind: "Flutter · Business",
    description: "The mobile version of a web inventory system: products, sales and customers through the existing API.",
    tags: ["Flutter", "REST API"],
  },
  {
    title: "ODRs — Law Firm",
    kind: "Flutter · Legal",
    description: "Case management for a law firm: clients, case details and related paperwork.",
    tags: ["Flutter", "REST API"],
  },
  {
    title: "Book Store (Windows)",
    kind: "Flutter Desktop",
    description: "A Windows app for book inventory and invoice generation.",
    tags: ["Flutter", "Windows", "Firebase"],
  },
  {
    title: "Invoice Maker",
    kind: "Flutter · Business",
    description: "Create branded invoices and export or print them as PDF.",
    tags: ["Flutter", "PDF"],
  },
  {
    title: "All In One Calculator",
    kind: "Flutter · Utility",
    description: "Calculator, currency exchanger (via API), BMI calculator and unit converter in one app.",
    tags: ["Flutter", "REST API"],
  },
  {
    title: "FIT Solutions Website",
    kind: "Web · Next.js",
    description: "A bilingual English / Arabic company website with full RTL support, statically generated.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Arabic RTL"],
  },
  {
    title: "Online Quran Scholars",
    kind: "Web · React",
    description: "Website for an online Quran academy with an EmailJS contact form, hosted on Firebase.",
    tags: ["React", "Vite", "Firebase Hosting"],
  },
];

export const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export type Service = {
  icon: string;
  title: string;
  desc: string;
};

export const integrations: { label: string; group: string }[] = [
  { label: "Google Sign-In", group: "Auth" },
  { label: "Apple Sign-In", group: "Auth" },
  { label: "Facebook Login", group: "Auth" },
  { label: "TikTok Login", group: "Auth" },
  { label: "Phone OTP", group: "Auth" },
  { label: "Stripe", group: "Payments" },
  { label: "RevenueCat", group: "Payments" },
  { label: "App Store IAP", group: "Payments" },
  { label: "Play Billing", group: "Payments" },
  { label: "OpenAI", group: "AI" },
  { label: "Claude API", group: "AI" },
  { label: "Gemini", group: "AI" },
  { label: "Firebase", group: "Backend" },
  { label: "Firestore", group: "Backend" },
  { label: "Cloud Functions", group: "Backend" },
  { label: "FCM Push", group: "Engagement" },
  { label: "OneSignal", group: "Engagement" },
  { label: "Branch / Deep Links", group: "Engagement" },
  { label: "Stream Chat", group: "Real-time" },
  { label: "Agora", group: "Real-time" },
  { label: "Mixpanel", group: "Analytics" },
  { label: "Firebase Analytics", group: "Analytics" },
];

export const services: Service[] = [
  {
    icon: "💰",
    title: "App Launch & Monetization",
    desc: "Submit to App Store & Play Store, set up subscriptions and in-app purchases with RevenueCat / StoreKit / Play Billing, integrate Stripe — get your app live and earning, not stuck in review.",
  },
  {
    icon: "🛠",
    title: "Rescue & Improve Existing Apps",
    desc: "I take over half-built, AI-generated or early-stage apps and turn them into stable, shippable products. Untangle messy code, fix architecture, get back on track.",
  },
  {
    icon: "🚀",
    title: "MVP → Production-Ready",
    desc: "From Figma or rough prototype to App Store and Play Store in weeks — proper auth, analytics, payments, push notifications and a real Firebase backend.",
  },
  {
    icon: "💬",
    title: "Real-Time & Engagement",
    desc: "Live chat, video calls, group messaging, push notifications, deep links and presence — built with Firestore, WebSockets, FCM and Stream / Agora when you need to scale.",
  },
  {
    icon: "🤖",
    title: "AI Features That Actually Work",
    desc: "OpenAI / Claude / Gemini chatbots with streaming and memory, voice assistants, OCR, image generation — wired into mobile UX with proper rate-limiting, caching and cost control.",
  },
  {
    icon: "⚡",
    title: "Performance & Bug Fixes",
    desc: "Slow screens, frame drops, prod-only crashes, broken builds, failing release pipelines — I find the root cause and fix it for good, not just patch it.",
  },
];
