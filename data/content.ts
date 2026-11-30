import type {
  Achievement,
  BlogPost,
  Certificate,
  ExperienceItem,
  FaqItem,
  GalleryItem,
  Service,
  Stat,
  Testimonial,
  Tool,
} from "@/types";

/* ------------------------------------------------------------------ */
/*  Site identity                                                       */
/* ------------------------------------------------------------------ */

export const profile = {
  name: "Riyad Sarkar",
  initials: "RS",
  role: "Cybersecurity & Digital Account Recovery Specialist",
  location: "Bangladesh",
  email: process.env.NEXT_PUBLIC_PROFILE_EMAIL ?? "riyadsarkar1243@gmail.com",
  whatsapp: process.env.NEXT_PUBLIC_PROFILE_WHATSAPP ?? "+8801577174050",
  cvUrl: process.env.NEXT_PUBLIC_CV_URL ?? "/cv/Riyad-Sarkar-CV.pdf",
  avatar: "/profile.webp",
};

export const socials = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: process.env.NEXT_PUBLIC_PROFILE_WHATSAPP
      ? `https://wa.me/${process.env.NEXT_PUBLIC_PROFILE_WHATSAPP.replace(/[^0-9]/g, "")}`
      : "https://wa.me/8801577174050",
  },
  {
    id: "messenger",
    label: "Messenger",
    href: process.env.NEXT_PUBLIC_PROFILE_FACEBOOK ?? "https://www.facebook.com/RiyadSarkar007",
  },
  {
    id: "email",
    label: "Email",
    href: `mailto:${process.env.NEXT_PUBLIC_PROFILE_EMAIL ?? "riyadsarkar1243@gmail.com"}`,
  },
  {
    id: "github",
    label: "GitHub",
    href: process.env.NEXT_PUBLIC_PROFILE_GITHUB ?? "https://github.com/riyadsarkar07",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: process.env.NEXT_PUBLIC_PROFILE_LINKEDIN ?? "https://www.linkedin.com/in/riyad-sarkar-6694a2180",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: process.env.NEXT_PUBLIC_PROFILE_FACEBOOK ?? "https://www.facebook.com/RiyadSarkar007",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: process.env.NEXT_PUBLIC_PROFILE_INSTAGRAM ?? "https://www.instagram.com/riyad__sharker",
  },
  {
    id: "telegram",
    label: "Telegram",
    href: process.env.NEXT_PUBLIC_PROFILE_TELEGRAM ?? "https://t.me/Riyads11",
  },
];

export const typingWords = [
  "Cyber Security",
  "Digital Recovery",
  "Online Protection",
  "Business Security",
  "Account Recovery",
];

/* ------------------------------------------------------------------ */
/*  Navigation                                                          */
/* ------------------------------------------------------------------ */

export const navItems = [
  { id: "home", labelKey: "home", href: "#home" },
  { id: "about", labelKey: "about", href: "#about" },
  { id: "services", labelKey: "services", href: "#services" },
  { id: "experience", labelKey: "experience", href: "#experience" },
  { id: "achievements", labelKey: "achievements", href: "#achievements" },
  { id: "certificates", labelKey: "certificates", href: "#certificates" },
  { id: "testimonials", labelKey: "testimonials", href: "#testimonials" },
  { id: "blog", labelKey: "blog", href: "#blog" },
  { id: "faq", labelKey: "faq", href: "#faq" },
  { id: "gallery", labelKey: "gallery", href: "#gallery" },
  { id: "contact", labelKey: "contact", href: "#contact" },
];

export const sectionIds = navItems.map((item) => item.id);

/* ------------------------------------------------------------------ */
/*  Stats                                                               */
/* ------------------------------------------------------------------ */

export const stats: Stat[] = [];

/* ------------------------------------------------------------------ */
/*  Services                                                            */
/* ------------------------------------------------------------------ */

export const services: Service[] = [
  {
    id: "facebook-account",
    title: "Facebook Account Recovery",
    description:
      "Regain access to disabled, hacked, or locked Facebook accounts with a proven, documented recovery process.",
    icon: "facebook",
    features: ["Hacked accounts", "Disabled accounts", "Locked / checkpoint"],
    gradient: "from-sky-500/20 to-blue-600/10",
    category: "Account Recovery",
    featured: true,
  },
  {
    id: "facebook-page",
    title: "Facebook Page Recovery",
    description:
      "Recover lost or hijacked business pages, restore admin access and secure your brand presence.",
    icon: "globe",
    features: ["Page hijacking", "Lost admin access", "Fan page restoration"],
    gradient: "from-blue-600/20 to-indigo-600/10",
    category: "Account Recovery",
  },
  {
    id: "instagram-recovery",
    title: "Instagram Recovery",
    description:
      "Recover hacked, disabled or deactivated Instagram accounts and secure your personal brand.",
    icon: "instagram",
    features: ["Hacked accounts", "Disabled accounts", "Two-factor lockout"],
    gradient: "from-fuchsia-500/15 to-pink-500/10",
    category: "Account Recovery",
    featured: true,
  },
  {
    id: "business-manager",
    title: "Business Manager Recovery",
    description:
      "Restore access to Meta Business Manager, Ad accounts and pages with full ownership verification.",
    icon: "briefcase",
    features: ["BM ownership", "Ad account access", "Business verification"],
    gradient: "from-cyan-500/20 to-blue-500/10",
    category: "Meta & Advertising",
    featured: true,
  },
  {
    id: "facebook-ads",
    title: "Facebook Ads Recovery",
    description:
      "Recover suspended ad accounts, lift restrictions and restore access to your advertising capital.",
    icon: "megaphone",
    features: ["Ad account bans", "Payment issues", "Account quality flags"],
    gradient: "from-amber-500/15 to-orange-500/10",
    category: "Meta & Advertising",
  },
  {
    id: "meta-verification",
    title: "Meta Business Verification",
    description:
      "Complete blue badge verification and business verification for pages and brands on Meta platforms.",
    icon: "badgeCheck",
    features: ["Blue badge", "Business verification", "Official status"],
    gradient: "from-blue-500/20 to-sky-500/10",
    category: "Meta & Advertising",
  },
  {
    id: "youtube-recovery",
    title: "YouTube Recovery",
    description:
      "Regain access to hacked or lost YouTube channels and secure your creator business.",
    icon: "youtube",
    features: ["Channel hijacking", "Brand account access", "Monetization restore"],
    gradient: "from-red-500/15 to-rose-500/10",
    category: "Account Recovery",
  },
  {
    id: "google-account",
    title: "Google Account Recovery",
    description:
      "Recover Google accounts, Gmail, Google Ads and Google Workspace access with secure verification.",
    icon: "mail",
    features: ["Gmail recovery", "Google Ads access", "Workspace restore"],
    gradient: "from-emerald-500/15 to-teal-500/10",
    category: "Account Recovery",
  },
  {
    id: "copyright",
    title: "Copyright Assistance",
    description:
      "File copyright takedowns and protect your original content across social platforms and the web.",
    icon: "copyright",
    features: ["DMCA takedowns", "Content theft", "Copyright registration"],
    gradient: "from-indigo-500/20 to-violet-500/10",
    category: "Content & Identity",
  },
  {
    id: "dmca",
    title: "DMCA Consultation",
    description:
      "Professional guidance through the DMCA process — notices, counter-notices and takedowns.",
    icon: "scale",
    features: ["Takedown notices", "Legal guidance", "Retraction strategy"],
    gradient: "from-purple-500/15 to-indigo-500/10",
    category: "Content & Identity",
  },
  {
    id: "fake-account",
    title: "Fake Account Removal",
    description:
      "Report and remove impersonation accounts and fraudulent profiles that misuse your identity.",
    icon: "userX",
    features: ["Impersonation", "Scam accounts", "Brand impersonation"],
    gradient: "from-rose-500/15 to-red-500/10",
    category: "Content & Identity",
  },
  {
    id: "identity-protection",
    title: "Identity Protection",
    description:
      "Proactive safeguards for your digital identity across email, social media and the dark web.",
    icon: "fingerprint",
    features: ["Identity monitoring", "Dark web alerts", "Preventive hardening"],
    gradient: "from-sky-500/20 to-cyan-500/10",
    category: "Content & Identity",
    featured: true,
  },
  {
    id: "security-consultation",
    title: "Security Consultation",
    description:
      "One-on-one expert consultation to assess, harden and secure your personal or business digital presence.",
    icon: "shieldCheck",
    features: ["Risk assessment", "Security roadmap", "Expert guidance"],
    gradient: "from-blue-600/20 to-cyan-500/10",
    category: "Security & Advisory",
    featured: true,
  },
  {
    id: "privacy-protection",
    title: "Privacy Protection",
    description:
      "Minimise your digital footprint and lock down your privacy across platforms and services.",
    icon: "lock",
    features: ["Privacy audit", "Data minimization", "Exposure removal"],
    gradient: "from-teal-500/15 to-emerald-500/10",
    category: "Security & Advisory",
  },
  {
    id: "risk-assessment",
    title: "Digital Risk Assessment",
    description:
      "A deep security audit of your accounts, passwords, and exposure — with a clear action plan.",
    icon: "scanSearch",
    features: ["Full audit", "Exposure scan", "Actionable report"],
    gradient: "from-cyan-500/20 to-sky-500/10",
    category: "Security & Advisory",
  },
  {
    id: "business-protection",
    title: "Business Cyber Protection",
    description:
      "End-to-end security program for businesses — team training, account hygiene and brand defense.",
    icon: "building2",
    features: ["Team training", "Account security", "Brand defense"],
    gradient: "from-indigo-500/20 to-blue-600/10",
    category: "Security & Advisory",
    featured: true,
  },
  {
    id: "email-security",
    title: "Email Security",
    description:
      "Protect your inbox from phishing, spoofing and takeover with robust email security practices.",
    icon: "shieldAlert",
    features: ["Phishing defense", "SPF / DKIM setup", "Takeover prevention"],
    gradient: "from-sky-500/20 to-blue-500/10",
    category: "Security & Advisory",
  },
  {
    id: "brand-protection",
    title: "Brand Protection",
    description:
      "Safeguard your brand across social channels, domains and marketplaces from abuse and impersonation.",
    icon: "trademark",
    features: ["Brand monitoring", "Takedown strategy", "Domain defense"],
    gradient: "from-blue-500/20 to-violet-500/10",
    category: "Content & Identity",
  },
  {
    id: "reputation",
    title: "Online Reputation Management",
    description:
      "Rebuild, protect and enhance your online reputation with strategic digital presence management.",
    icon: "star",
    features: ["Reputation audit", "Review strategy", "Search presence"],
    gradient: "from-amber-500/15 to-yellow-500/10",
    category: "Content & Identity",
  },
];

/* ------------------------------------------------------------------ */
/*  Experience                                                          */
/* ------------------------------------------------------------------ */

export const experience: ExperienceItem[] = [];

/* ------------------------------------------------------------------ */
/*  Certificates                                                        */
/* ------------------------------------------------------------------ */

export const certificates: Certificate[] = [];

/* ------------------------------------------------------------------ */
/*  Achievements                                                        */
/* ------------------------------------------------------------------ */

export const achievements: Achievement[] = [];

/* ------------------------------------------------------------------ */
/*  Client logos (text-based premium marquee)                           */
/* ------------------------------------------------------------------ */

export const clientLogos: string[] = [];

/* ------------------------------------------------------------------ */
/*  Testimonials                                                        */
/* ------------------------------------------------------------------ */

export const testimonials: Testimonial[] = [];

/* ------------------------------------------------------------------ */
/*  FAQ                                                                 */
/* ------------------------------------------------------------------ */

export const faqs: FaqItem[] = [
  {
    id: "faq-1",
    question: "How long does account recovery take?",
    answer:
      "Most Facebook and Instagram recoveries are resolved within 24–72 hours. Complex cases involving Business Manager or financial verification can take 3–7 days. Every case gets a realistic timeline before we begin.",
  },
  {
    id: "faq-2",
    question: "Is my information kept private?",
    answer:
      "Absolutely. All case details, documents and communications are handled with strict confidentiality. I follow professional security protocols and never share client information.",
  },
  {
    id: "faq-3",
    question: "Can you recover an account I have no access to at all?",
    answer:
      "Yes — this is my speciality. I work with whatever identifying information you can provide, including purchase receipts, original emails, login history and device details.",
  },
  {
    id: "faq-4",
    question: "Which platforms do you support?",
    answer:
      "Facebook, Instagram, Meta Business Manager, Facebook Ads, YouTube, Google (Gmail, Ads, Workspace), Microsoft and more. If it's a major platform, I can almost certainly help.",
  },
  {
    id: "faq-5",
    question: "How much does a consultation cost?",
    answer:
      "Initial consultations start with a free diagnostic discussion. Recovery and protection engagements are quoted per case after understanding the full scope. No hidden fees, ever.",
  },
  {
    id: "faq-6",
    question: "Do you offer ongoing protection plans?",
    answer:
      "Yes. I offer monthly business protection plans covering account monitoring, brand defense, team training and rapid response if an incident ever occurs.",
  },
];

/* ------------------------------------------------------------------ */
/*  Blog                                                                */
/* ------------------------------------------------------------------ */

export const blogPosts: BlogPost[] = [
  {
    "slug": "how-to-recover-a-hacked-facebook-account",
    "title": "Recovering a compromised Facebook account",
    "excerpt": "A practical guide to official recovery paths, ownership evidence and post-recovery security.",
    "date": "2026-07-28",
    "readTime": 2,
    "category": "Account Recovery",
    "cover": "facebook-recovery",
    "content": [
      "If you own the account or are authorised to act for its owner, start with the official Facebook recovery page on a device you have previously used where possible. Follow only the instructions shown by the platform.",
      "Secure the linked email account and recovery phone. Record relevant changes and timestamps without copying passwords, one-time codes or recovery codes into a support message.",
      "Once access returns, review active sessions, change reused passwords, enable MFA and check connected apps and recovery details. Recovery is not guaranteed; available checks depend on the platform and account."
    ]
  },
  {
    "slug": "protecting-your-business-from-phishing",
    "title": "Reducing phishing risk in a small business",
    "excerpt": "A layered approach to verifying requests, protecting accounts and responding to suspicious messages.",
    "date": "2026-07-10",
    "readTime": 2,
    "category": "Cyber Security",
    "cover": "phishing-defense",
    "content": [
      "Verify unexpected payment, credential and access requests through a known independent channel. Do not rely on a display name or the sender's claimed urgency.",
      "Use unique passwords, phishing-resistant MFA where supported, limited administrator privileges and email authentication (SPF, DKIM and DMARC). These controls reduce specific risks; none prevents every phishing attempt.",
      "Make reporting easy. If compromise is suspected, notify the responsible administrator, contain affected sessions, preserve relevant records and review recovery channels before restoring normal access."
    ]
  },
  {
    "slug": "what-to-do-when-your-instagram-is-hacked",
    "title": "What to do when your Instagram is compromised",
    "excerpt": "Official account recovery and practical steps to reduce repeat compromise.",
    "date": "2026-06-21",
    "readTime": 2,
    "category": "Account Recovery",
    "cover": "instagram-recovery",
    "content": [
      "For an account you own or are authorised to manage, use Instagram's official hacked-account help flow. The verification options offered can vary.",
      "Secure the linked email and phone first if they are compromised. Keep records of changes and official messages, but do not send verification codes to anyone offering recovery help.",
      "After regaining access, review sessions, recovery methods, linked accounts and third-party access. Enable MFA and choose a unique password. No third party can promise a particular recovery outcome."
    ]
  },
  {
    "slug": "securing-your-digital-identity-in-2026",
    "title": "A practical digital identity security review",
    "excerpt": "Prioritise your email, recovery channels, passwords and high-value accounts.",
    "date": "2026-05-30",
    "readTime": 2,
    "category": "Cyber Security",
    "cover": "identity-security",
    "content": [
      "List accounts that control access to other accounts, especially primary email and password managers. Use a unique password for each service.",
      "Enable MFA, preferably phishing-resistant methods when supported. Store recovery codes securely and separately from your everyday device.",
      "Review public profile details, active sessions, authorised apps and recovery email addresses. Remove unused access only after confirming you have a reliable way to recover your own account."
    ]
  },
  {
    "slug": "dmca-takedowns-a-practical-guide",
    "title": "Preparing a copyright report",
    "excerpt": "Collecting ownership and infringement information before using an official reporting process.",
    "date": "2026-05-08",
    "readTime": 2,
    "category": "Copyright",
    "cover": "dmca-guide",
    "content": [
      "Only the rights holder or an authorised representative should submit a copyright report. Confirm the rights and applicable process before reporting.",
      "Keep URLs for the original and reported material and record relevant publication details. Use the platform's official reporting form and provide truthful information.",
      "Copyright procedures, exceptions and counter-notices vary. This is general information, not legal advice; consult qualified counsel for disputes or formal legal action."
    ]
  },
  {
    "slug": "two-factor-authentication-everything-you-need",
    "title": "Understanding multi-factor authentication",
    "excerpt": "Choose suitable second factors and plan for safe recovery.",
    "date": "2026-04-15",
    "readTime": 2,
    "category": "Cyber Security",
    "cover": "2fa-guide",
    "content": [
      "MFA combines more than one authentication factor. It reduces the risk from stolen passwords, but does not eliminate session theft or phishing.",
      "Prefer phishing-resistant passkeys or security keys when supported. Authenticator apps can reduce reliance on SMS; choose methods appropriate to the account and its recovery options.",
      "Keep recovery codes private and securely stored. Review trusted devices and recovery channels periodically, especially after changing phones or losing a device."
    ]
  }
];

/* ------------------------------------------------------------------ */
/*  Gallery                                                             */
/* ------------------------------------------------------------------ */

export const galleryItems: GalleryItem[] = [];

/* ------------------------------------------------------------------ */
/*  Tools / Platforms                                                   */
/* ------------------------------------------------------------------ */

export const tools: Tool[] = [];

/* ------------------------------------------------------------------ */
/*  Skill radar data                                                    */
/* ------------------------------------------------------------------ */

export const radarSkills: { label: string; value: number }[] = [];

/* ------------------------------------------------------------------ */
/*  Contact / availability                                               */
/* ------------------------------------------------------------------ */

const availabilityEnv = process.env.NEXT_PUBLIC_AVAILABILITY_STATUS?.toLowerCase();

export const availability = {
  status: availabilityEnv === "unavailable" ? "unavailable" : "available",
  availableLabel: "Available for New Projects",
  unavailableLabel: "Currently Unavailable",
  note: "Open to website, web app and security consultation work.",
  responseTime: null as string | null,
} as const;

export const consultationTimes = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "04:00 PM",
  "06:00 PM",
  "08:00 PM",
];

export const galleryCategories = [
  "All",
  "Monitoring",
  "Protection",
  "Infrastructure",
  "Analytics",
  "Response",
  "Networking",
  "Cryptography",
  "Scanning",
];

export const serviceCategories = [
  "Account Recovery",
  "Meta & Advertising",
  "Content & Identity",
  "Security & Advisory",
] as const;
