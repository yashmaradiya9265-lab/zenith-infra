import type { Dish } from "@/components/ui/dish-orbit-carousel";

export type FeatureFlowNode = {
  step: string;
  label: string;
  detail: string;
};

export type FeatureGraphBar = {
  label: string;
  value: number; // 0-100
  note: string;
};

export type FeaturePointer = {
  title: string;
  summary: string;
};

export type WipaFeatureDetail = Dish & {
  id: number;
  route: string;
  headline: string;
  flowTitle: string;
  flowNodes: [FeatureFlowNode, FeatureFlowNode, FeatureFlowNode, FeatureFlowNode];
  graphTitle: string;
  graphBars: [FeatureGraphBar, FeatureGraphBar, FeatureGraphBar];
  pointers: [FeaturePointer, FeaturePointer, FeaturePointer, FeaturePointer];
  useCase: {
    scenario: string;
    outcome: string;
  };
};

export const WIPA_FEATURES: WipaFeatureDetail[] = [
  {
    id: 1,
    route: "/community",
    eyebrow: "#01 · WIPA Platform Pillar",
    title: "Community & Professional",
    subtitle: "Networking",
    label: "Community & Professional Networking",
    image: "/images/features/21f.png",
    alt: "Community & Professional Networking",
    rating: 4.9,
    chef: "Community Hub",
    kitchen: "Global IP Network · All Chapters",
    description:
      "Connect with women across patents, trademarks, and copyright through interest groups, forums, and direct peer messaging.",
    likes: 1840,
    ingredients: ["Discussion Forums", "Chapter Groups", "Peer DMs", "Global Circles"],
    accent: "#8b7cf6",
    headline: "A trusted global network built exclusively for women shaping intellectual property.",
    flowTitle: "How Member Networking Flows",
    flowNodes: [
      { step: "01", label: "Join Your Circles", detail: "Pick regional chapters & IP specialties" },
      { step: "02", label: "Topic Forums", detail: "Exchange briefs on patents, TM & AI law" },
      { step: "03", label: "Direct Connect", detail: "Start encrypted 1-on-1 peer conversations" },
      { step: "04", label: "Lasting Alliances", detail: "Build co-counsel & cross-border trust" },
    ],
    graphTitle: "Network Impact Metrics",
    graphBars: [
      { label: "Cross-Border Practice Reach", value: 94, note: "All major IP jurisdictions" },
      { label: "Peer Response Quality", value: 92, note: "Verified IP practitioners only" },
      { label: "Chapter Collaboration", value: 88, note: "Regional & specialty circles" },
    ],
    pointers: [
      {
        title: "Curated IP Practice Forums",
        summary:
          "Participate in focused threads covering Patent Prosecution, Trademark Strategy, Design Rights, Licensing, and Litigation—without social media noise.",
      },
      {
        title: "Regional Chapter & Global Feed",
        summary:
          "Stay connected with both your local legal market and international practitioners through chapter announcements and a unified community stream.",
      },
      {
        title: "Direct 1-on-1 & Group Messaging",
        summary:
          "Message trusted peers directly or spin up private working groups to coordinate filings, conference meetups, or panel collaborations.",
      },
      {
        title: "Vetted, Supportive Environment",
        summary:
          "Every member profile is aligned with the Women's IP Alliance charter, ensuring high-trust discussions and constructive professional exchange.",
      },
    ],
    useCase: {
      scenario:
        "An in-house trademark counsel in London needs trusted local filing insights in Brazil and Japan before a product launch.",
      outcome:
        "She posts in the Global Trademarks circle and messages two verified WIPA counsel directly—getting practical local guidance the same day.",
    },
  },
  {
    id: 2,
    route: "/community",
    eyebrow: "#02 · WIPA Platform Pillar",
    title: "WIPA Live",
    subtitle: "Lounge",
    label: "WIPA Live Lounge",
    image: "/images/features/22f.png",
    alt: "WIPA Live Lounge",
    rating: 4.9,
    chef: "Live Lounge",
    kitchen: "Real-Time Rooms · Global Connect",
    description:
      "Drop into real-time audio and topic lounges for spontaneous IP discussions, cross-border coffee chats, and live briefings.",
    likes: 1620,
    ingredients: ["Drop-In Rooms", "Live Panels", "Member Host", "Global Hangouts"],
    accent: "#60a5fa",
    headline: "Always-on interactive spaces where spontaneous conversations turn into global opportunities.",
    flowTitle: "Live Lounge Experience",
    flowNodes: [
      { step: "01", label: "Enter Active Room", detail: "Browse open coffee chats or topic rooms" },
      { step: "02", label: "Listen or Speak", detail: "Raise hand to join live practitioner panels" },
      { step: "03", label: "Share Insights", detail: "Drop live links, citations & Q&A notes" },
      { step: "04", label: "Follow-Up Thread", detail: "Continue connections in 1-on-1 DMs" },
    ],
    graphTitle: "Engagement Across Time Zones",
    graphBars: [
      { label: "Spontaneous Connection Speed", value: 96, note: "Drop in anytime, zero scheduling" },
      { label: "Cross-Time-Zone Activity", value: 90, note: "EMEA · Americas · APAC rooms" },
      { label: "Host-Led Micro Briefings", value: 86, note: "15–30 min high-signal sessions" },
    ],
    pointers: [
      {
        title: "Drop-In Virtual Coffee Lounges",
        summary:
          "Meet peers between client calls in relaxed, open audio/video rooms designed for natural introductions rather than rigid formal webinars.",
      },
      {
        title: "Rapid Policy & Case Law Debriefs",
        summary:
          "When a landmark UPC decision or USPTO/EPO rule drops, jump into member-hosted reaction rooms for immediate peer perspective.",
      },
      {
        title: "Multi-Region Presence",
        summary:
          "Rotating lounges welcome practitioners across APAC, Europe, Africa, and the Americas so members always find active peers online.",
      },
      {
        title: "Zero Calendar Friction",
        summary:
          "No multi-week email back-and-forth required—see who is active, step into the conversation, and carry relationships into your inbox.",
      },
    ],
    useCase: {
      scenario:
        "A solo patent practitioner working remotely wants real-time brainstorming around newly issued AI inventorship examination guidelines.",
      outcome:
        "She drops into the AI & Patents Lounge, swaps viewpoints with three examiners and partners in 20 minutes, and leaves with clear talking points.",
    },
  },
  {
    id: 3,
    route: "/sallyip",
    eyebrow: "#03 · WIPA Platform Pillar",
    title: "Artificial Intelligence –",
    subtitle: "Sally IP",
    label: "Artificial Intelligence – Sally IP",
    image: "/images/features/23f.png",
    alt: "Artificial Intelligence – Sally IP",
    rating: 5.0,
    chef: "Sally IP Co-Pilot",
    kitchen: "AI Legal Tech · 15 Credits/mo",
    description:
      "Complimentary Sally IP Basic co-pilot included for research synthesis, structured IP drafting, and specialist daily workflows.",
    likes: 2150,
    ingredients: ["IP Research AI", "Drafting Aid", "Workflow Prep", "15 Monthly Credits"],
    accent: "#fb927c",
    headline: "An AI-powered IP co-pilot included with WIPA membership—built for real intellectual property workflows.",
    flowTitle: "Sally IP Co-Pilot Workflow",
    flowNodes: [
      { step: "01", label: "Frame IP Query", detail: "Enter classification, claim or research prompt" },
      { step: "02", label: "AI Analysis", detail: "Sally IP synthesizes domain-aware structures" },
      { step: "03", label: "Draft & Refine", detail: "Generate clean starting outlines & memos" },
      { step: "04", label: "Practitioner Review", detail: "Finalize faster with full attorney oversight" },
    ],
    graphTitle: "Workflow Acceleration",
    graphBars: [
      { label: "First-Draft Prep Speed", value: 95, note: "Structured starting points in seconds" },
      { label: "IP Domain Focus", value: 93, note: "Tailored beyond generic chatbots" },
      { label: "Complimentary Member Value", value: 100, note: "15 Sally IP credits/mo included" },
    ],
    pointers: [
      {
        title: "15 Monthly Sally IP Credits Included",
        summary:
          "Founding and eligible WIPA members receive complimentary Sally IP Basic access with 15 monthly credits ready to use inside their workflow.",
      },
      {
        title: "Structured IP Drafting Assistance",
        summary:
          "Turn raw technical notes or trademark clearance ideas into well-organized summaries, client briefing outlines, and claim-tree starting points.",
      },
      {
        title: "Deep Concept Exploration",
        summary:
          "Untangle complex cross-jurisdictional concepts or comparative statutory questions faster before diving into formal statutory verification.",
      },
      {
        title: "Built to Augment Legal Judgment",
        summary:
          "Eliminates blank-page friction while keeping the IP practitioner firmly in control of accuracy, confidentiality, and legal strategy.",
      },
    ],
    useCase: {
      scenario:
        "A partner needs a clear initial comparison structure for software-related invention eligibility across EPO and USPTO ahead of a client call.",
      outcome:
        "Using 2 Sally IP credits, she produces a structured briefing framework in minutes and spends her time refining strategic recommendations.",
    },
  },
  {
    id: 4,
    route: "/",
    eyebrow: "#04 · WIPA Platform Pillar",
    title: "Multilingual Communication",
    subtitle: "& Accessibility",
    label: "Multilingual Communication & Accessibility",
    image: "/images/features/24f.png",
    alt: "Multilingual Communication & Accessibility",
    rating: 4.9,
    chef: "Live Translation",
    kitchen: "10+ Languages · Borderless Chat",
    description:
      "Converse effortlessly across borders with instant in-thread message translation across 10 languages plus full accessibility tools.",
    likes: 1930,
    ingredients: ["10 Languages", "Live Auto-Bridge", "Original Toggle", "Accessible UI"],
    accent: "#7dd3fc",
    headline: "Write naturally in your own language—every member reads and replies effortlessly in theirs.",
    flowTitle: "Real-Time Live Translation Bridge",
    flowNodes: [
      { step: "01", label: "Write Naturally", detail: "Compose in Japanese, Spanish, French, Hindi..." },
      { step: "02", label: "Live Auto-Bridge", detail: "Preserves IP context across 10+ languages" },
      { step: "03", label: "Native Delivery", detail: "Recipient reads instantly in their language" },
      { step: "04", label: "Audit Original", detail: "One-tap toggle reveals exact source text" },
    ],
    graphTitle: "Language & Accessibility Coverage",
    graphBars: [
      { label: "Supported Platform Languages", value: 96, note: "EN · JA · FR · ES · DE · AR · PT · ZH · KO · HI" },
      { label: "In-Thread Translation Speed", value: 98, note: "Real-time delivery per message" },
      { label: "Accessibility & RTL Support", value: 94, note: "Full RTL, screen-reader & original toggle" },
    ],
    pointers: [
      {
        title: "Seamless 10-Language Live Bridge",
        summary:
          "Supports English, Japanese, French, Spanish, German, Arabic, Portuguese, Mandarin, Korean, and Hindi right inside platform messaging.",
      },
      {
        title: "Instant 'See Original' Verification",
        summary:
          "Legal precision matters: every translated message keeps a single click to inspect the sender's exact original phrasing.",
      },
      {
        title: "Multi-Script & RTL Typography",
        summary:
          "Engineered for clean Devanagari, Arabic right-to-left, and CJK scripts without broken characters or awkward layout shifts.",
      },
      {
        title: "Inclusive Accessibility Standards",
        summary:
          "High-contrast typography, keyboard-navigable controls, and clear screen-reader semantics ensure everyone participates on equal footing.",
      },
    ],
    useCase: {
      scenario:
        "A patent attorney in Tokyo and an IP counsel in São Paulo coordinate a PCT national phase strategy without sharing a fluent common language.",
      outcome:
        "Each writes in their native tongue while the Live Bridge delivers crisp translated replies in real time with original-text verification.",
    },
  },
  {
    id: 5,
    route: "/members-directory",
    eyebrow: "#05 · WIPA Platform Pillar",
    title: "Professional Profiles",
    subtitle: "& Visibility",
    label: "Professional Profiles & Visibility",
    image: "/images/features/25f.png",
    alt: "Professional Profiles & Visibility",
    rating: 4.8,
    chef: "Member Directory",
    kitchen: "Verified Experts · Global Search",
    description:
      "Showcase your jurisdictions, credentials, and practice focus in the searchable global directory so clients and peers find you.",
    likes: 1490,
    ingredients: ["Verified Badge", "Specialty Tags", "Bio Showcase", "Speaker Profile"],
    accent: "#e89cf5",
    headline: "Stand out globally with a verified IP credential profile built for discovery and referrals.",
    flowTitle: "From Profile to Global Visibility",
    flowNodes: [
      { step: "01", label: "Build Profile", detail: "Add admissions, jurisdictions & practice areas" },
      { step: "02", label: "Earn Verification", detail: "Receive verified WIPA Alliance status" },
      { step: "03", label: "Directory Indexing", detail: "Appear in specialty & country searches" },
      { step: "04", label: "Win Referrals", detail: "Connect with global firms & speaking hosts" },
    ],
    graphTitle: "Discoverability Signals",
    graphBars: [
      { label: "Jurisdiction Filtering Accuracy", value: 95, note: "Filter by country, bar & IP type" },
      { label: "Referral Readiness", value: 91, note: "Verified firm & in-house credentials" },
      { label: "Speaker & Board Visibility", value: 87, note: "Highlight panels & publications" },
    ],
    pointers: [
      {
        title: "Rich IP Credential Architecture",
        summary:
          "Highlight admissions (USPTO, EPO, EUIPO, WIPO, national bars), technical STEM backgrounds, languages spoken, and sector expertise.",
      },
      {
        title: "Precision Global Member Search",
        summary:
          "Peers and corporate buyers locate exact specialists in seconds by jurisdiction, patent/trademark specialty, or industry vertical.",
      },
      {
        title: "Speaking & Thought-Leadership Showcase",
        summary:
          "Feature published articles, recent WIPA webinars, and panel topics directly on your profile to attract conference invitations.",
      },
      {
        title: "Direct Contact & Referral Handoff",
        summary:
          "Allow vetted members and prospective collaborators to message you seamlessly without exposing personal email addresses to spam.",
      },
    ],
    useCase: {
      scenario:
        "Conference organizers for an international biotech summit need a female European patent litigator experienced in SPC extensions.",
      outcome:
        "They filter the WIPA Directory by UPC + Biotech + Patents and invite the ideal specialist within five minutes.",
    },
  },
  {
    id: 6,
    route: "/faqs",
    eyebrow: "#06 · WIPA Platform Pillar",
    title: "Resource",
    subtitle: "Library",
    label: "Resource Library",
    image: "/images/features/26f.png",
    alt: "Resource Library",
    rating: 4.9,
    chef: "Knowledge Vault",
    kitchen: "Templates · Briefings · Guides",
    description:
      "Browse practical IP templates, regulatory updates, career guides, and member-curated research papers with fast smart search.",
    likes: 1710,
    ingredients: ["Practice Guides", "IP Templates", "Case Briefings", "AI Search"],
    accent: "#fb923c",
    headline: "A living knowledge vault of vetted IP playbooks, templates, and international regulatory briefings.",
    flowTitle: "Smart Knowledge Discovery",
    flowNodes: [
      { step: "01", label: "Search Query", detail: "Find docs by topic, right type or region" },
      { step: "02", label: "Smart Filtering", detail: "Surface templates, checklists & papers" },
      { step: "03", label: "Preview & Save", detail: "Bookmark key briefs to your workspace" },
      { step: "04", label: "Apply in Practice", detail: "Adapt checklists to live client matters" },
    ],
    graphTitle: "Library Depth & Utility",
    graphBars: [
      { label: "Template & Checklist Utility", value: 94, note: "Ready-to-adapt practice playbooks" },
      { label: "Multi-Jurisdiction Coverage", value: 89, note: "Comparative global regulatory notes" },
      { label: "AI-Assisted Retrieval", value: 92, note: "Instant topic synthesis" },
    ],
    pointers: [
      {
        title: "Practical Practice Templates",
        summary:
          "Access checklists for IP audits, cross-border NDAs, licensing term sheets, and invention disclosure workflows curated by practitioners.",
      },
      {
        title: "Jurisdiction & Treaty Explainers",
        summary:
          "Stay sharp on Madrid Protocol nuances, Hague industrial design rules, PCT updates, and emerging AI copyright doctrine worldwide.",
      },
      {
        title: "Career & Leadership Toolkits",
        summary:
          "Explore business-development playbooks, partnership-track frameworks, and compensation negotiation resources written for women in IP.",
      },
      {
        title: "Member-Contributed Research",
        summary:
          "Read peer-authored whitepapers and case digests—and submit your own scholarship for global distribution across the Alliance.",
      },
    ],
    useCase: {
      scenario:
        "A mid-level associate prepares to lead her first multi-territory trademark portfolio audit for a retail client.",
      outcome:
        "She pulls the WIPA Portfolio Audit Checklist and Madrid Filing Guide from the Resource Library and hits the meeting fully prepared.",
    },
  },
  {
    id: 7,
    route: "/plans",
    eyebrow: "#07 · WIPA Platform Pillar",
    title: "Education & Professional",
    subtitle: "Development",
    label: "Education & Professional Development",
    image: "/images/features/27f.png",
    alt: "Education & Professional Development",
    rating: 4.9,
    chef: "WIPA Academy",
    kitchen: "Masterclasses · CPD Learning",
    description:
      "Advance your practice with on-demand masterclasses, CPD briefings, leadership workshops, and cross-jurisdiction deep dives.",
    likes: 1780,
    ingredients: ["Masterclasses", "CPD Briefings", "On-Demand Video", "Skill Tracks"],
    accent: "#f472b6",
    headline: "Continuous IP mastery and executive leadership development designed for every stage of your career.",
    flowTitle: "Structured Learning Journey",
    flowNodes: [
      { step: "01", label: "Select Track", detail: "Choose Technical IP, AI or Leadership" },
      { step: "02", label: "Watch Masterclass", detail: "Learn live or on-demand from top faculty" },
      { step: "03", label: "Peer Clinic", detail: "Apply concepts in small case workshops" },
      { step: "04", label: "Earn Recognition", detail: "Log CPD hours & unlock milestone badges" },
    ],
    graphTitle: "Curriculum Pillars",
    graphBars: [
      { label: "Substantive Global IP", value: 95, note: "Patents, TM, Copyright, Trade Secrets" },
      { label: "Legal Tech & AI Readiness", value: 93, note: "Applied IP automation & governance" },
      { label: "Leadership & Rainmaking", value: 90, note: "Partner track & GC executive skills" },
    ],
    pointers: [
      {
        title: "Global Practitioner Masterclasses",
        summary:
          "Learn directly from senior partners, judges, IP office leaders, and Chief IP Counsel sharing frontline tactical strategies.",
      },
      {
        title: "CPD / CLE Oriented Briefings",
        summary:
          "Structured, substantive sessions designed around continuing professional development priorities across key IP jurisdictions.",
      },
      {
        title: "On-Demand Replay Archive",
        summary:
          "Busy trial or prosecution schedule? Rewatch every masterclass, download slide decks, and review annotated takeaways anytime.",
      },
      {
        title: "Leadership & Client Growth Clinics",
        summary:
          "Dedicated workshops on pitching global clients, pricing IP portfolios, and building executive boardroom presence.",
      },
    ],
    useCase: {
      scenario:
        "A newly promoted IP Manager transitions from solo prosecution into managing global litigation budgets and executive reporting.",
      outcome:
        "She completes WIPA Academy's 'In-House IP Leadership' series over two weekends with practical budget models ready to deploy.",
    },
  },
  {
    id: 8,
    route: "/mentorship",
    eyebrow: "#08 · WIPA Platform Pillar",
    title: "International",
    subtitle: "Mentorship",
    label: "International Mentorship",
    image: "/images/features/28f.png",
    alt: "International Mentorship",
    rating: 4.9,
    chef: "Mentorship Program",
    kitchen: "1-on-1 Pairings · Global Senior Leaders",
    description:
      "Structured global mentorship matching emerging IP talent with seasoned partners, general counsel, and specialists worldwide.",
    likes: 1860,
    ingredients: ["Guided Pairings", "Senior Mentors", "Goal Tracking", "Global Reach"],
    accent: "#f29f8f",
    headline: "Guided cross-border mentorship accelerating the next generation of global women IP leaders.",
    flowTitle: "International Pairing Cycle",
    flowNodes: [
      { step: "01", label: "Define Goals", detail: "Share career stage, specialty & aspirations" },
      { step: "02", label: "Curated Match", detail: "Pair with a vetted international leader" },
      { step: "03", label: "Guided Cadence", detail: "Structured monthly check-ins & milestones" },
      { step: "04", label: "Pay It Forward", detail: "Grow from mentee into mentor over time" },
    ],
    graphTitle: "Mentorship Outcomes",
    graphBars: [
      { label: "Cross-Jurisdiction Matching", value: 94, note: "Pairings beyond local firm walls" },
      { label: "Senior Mentor Commitment", value: 96, note: "Partners, GCs & IP Directors" },
      { label: "Long-Term Sponsorship", value: 89, note: "Confidence, promotions & boards" },
    ],
    pointers: [
      {
        title: "Intelligent Goal-Based Matching",
        summary:
          "Whether preparing for the European Qualifying Exam, partner promotion, or shifting in-house, get matched with someone who walked that path.",
      },
      {
        title: "Independent Outside-Firm Perspective",
        summary:
          "Gain candid, confidential career advice from an international leader outside your daily workplace politics.",
      },
      {
        title: "Structured Conversation Frameworks",
        summary:
          "Both mentor and mentee receive conversation prompts and milestone templates so every session delivers tangible momentum.",
      },
      {
        title: "Two-Way Learning & Reverse Insights",
        summary:
          "Senior mentors connect with fresh perspectives on emerging technologies, AI workflows, and next-gen workplace expectations worldwide.",
      },
    ],
    useCase: {
      scenario:
        "A senior patent associate in Singapore is weighing launching her own boutique IP practice versus pursuing equity partnership.",
      outcome:
        "WIPA matches her with a boutique founder in Munich who guides her through client retention, pricing, and international referral networks.",
    },
  },
  {
    id: 9,
    route: "/job-board",
    eyebrow: "#09 · WIPA Platform Pillar",
    title: "Careers & Business",
    subtitle: "Opportunities",
    label: "Careers & Business Opportunities",
    image: "/images/features/29f.png",
    alt: "Careers & Business Opportunities",
    rating: 4.8,
    chef: "Careers & Referrals",
    kitchen: "IP Job Board · Advisory & Speaking",
    description:
      "Discover specialist IP roles, cross-border referral requests, board openings, and speaking invitations across the Alliance.",
    likes: 1540,
    ingredients: ["IP Job Board", "Referral Network", "Board Roles", "RFPs & Briefs"],
    accent: "#84cc16",
    headline: "Turn Alliance relationships into career-defining IP roles, client referrals, and advisory mandates.",
    flowTitle: "How Opportunities Circulate",
    flowNodes: [
      { step: "01", label: "Explore Openings", detail: "Roles, RFPs, board & speaking briefs" },
      { step: "02", label: "Filter Precision", detail: "Match remote, hybrid, firm or in-house" },
      { step: "03", label: "Warm Connection", detail: "Apply or message hiring leads directly" },
      { step: "04", label: "Grow Revenue", detail: "Capture cross-border IP referrals" },
    ],
    graphTitle: "Opportunity Channels",
    graphBars: [
      { label: "Specialist IP Job Relevance", value: 95, note: "100% focused on IP talent" },
      { label: "Inbound Referral Potential", value: 90, note: "Direct firm-to-firm work" },
      { label: "Executive & Board Listings", value: 85, note: "GC, Head of IP & Advisory seats" },
    ],
    pointers: [
      {
        title: "Curated Global IP Job Board",
        summary:
          "Specialized roles for patent engineers, trademark attorneys, IP paralegals, licensing leads, and Chief IP Counsel across top employers.",
      },
      {
        title: "Cross-Border Work Referrals",
        summary:
          "Access member-shared local counsel requests and foreign filing RFPs that keep client work circulating inside trusted WIPA circles.",
      },
      {
        title: "Advisory & Non-Executive Seats",
        summary:
          "Spot emerging startup advisory opportunities, tech-transfer boards, and university commercialization committees seeking IP expertise.",
      },
      {
        title: "Zero-Friction Recruiter & Member Posting",
        summary:
          "Hiring firms and in-house teams reach deeply qualified, committed IP talent globally without generic job-board clutter.",
      },
    ],
    useCase: {
      scenario:
        "A boutique Paris trademark firm wins a global fashion account needing local enforcement allies in Korea and Germany.",
      outcome:
        "They post a referral brief to verified WIPA members and assemble their cross-border enforcement team within 48 hours.",
    },
  },
  {
    id: 10,
    route: "/wipw-2027",
    eyebrow: "#10 · WIPA Platform Pillar",
    title: "Events &",
    subtitle: "Activities",
    label: "Events & Activities",
    image: "/images/features/30f.png",
    alt: "Events & Activities",
    rating: 4.9,
    chef: "Events Calendar",
    kitchen: "Global Summits · Local Chapters",
    description:
      "One-click RSVP for international roundtables, webinars, chapter meetups, and flagship annual summits including WIPW.",
    likes: 1690,
    ingredients: ["Global Summits", "Local Chapters", "Webinars", "1-Click RSVP"],
    accent: "#38bdf8",
    headline: "From intimate local chapter dinners to the flagship Women's IP World flagship summits—all in one calendar.",
    flowTitle: "Seamless Event Participation",
    flowNodes: [
      { step: "01", label: "Browse Calendar", detail: "Auto-adjusted to your local time zone" },
      { step: "02", label: "1-Click RSVP", detail: "Instant member pass & calendar sync" },
      { step: "03", label: "Pre-Event Circle", detail: "See attending peers & break the ice early" },
      { step: "04", label: "Live & Replay", detail: "Attend in-person, stream or watch later" },
    ],
    graphTitle: "Global Event Ecosystem",
    graphBars: [
      { label: "Flagship Summit Access (WIPW)", value: 98, note: "Priority member ticketing & lounges" },
      { label: "Virtual Roundtable Frequency", value: 92, note: "Monthly cross-border sessions" },
      { label: "Local Chapter Meetups", value: 88, note: "City hubs across 5 continents" },
    ],
    pointers: [
      {
        title: "Unified Global & Local Calendar",
        summary:
          "View upcoming WIPW global summits, regional chapter breakfasts, online salons, and partner IP conferences with automatic timezone conversion.",
      },
      {
        title: "Pre-Event Attendee Introductions",
        summary:
          "See fellow members heading to major conferences (INTA, AIPPI, APAA, WIPW) and arrange coffee chats before even boarding your flight.",
      },
      {
        title: "Hybrid Access Anywhere",
        summary:
          "Livestream flagship keynotes and interactive workshops straight inside the platform—or attend regional meetups face-to-face.",
      },
      {
        title: "Priority Member Perks",
        summary:
          "WIPA members unlock reserved seating, member-only VIP receptions, and preferred pass pricing on flagship Alliance summits.",
      },
    ],
    useCase: {
      scenario:
        "A member attends an international IP congress solo and wants meaningful introductions rather than wandering massive reception halls.",
      outcome:
        "She RSVPs to the WIPA Chapter Breakfast inside Events & Activities and connects with 12 peers before the main conference opens.",
    },
  },
  {
    id: 11,
    route: "/community",
    eyebrow: "#11 · WIPA Platform Pillar",
    title: "Games, Quizzes",
    subtitle: "& Rewards",
    label: "Games, Quizzes & Rewards",
    image: "/images/features/31f.png",
    alt: "Games, Quizzes & Rewards",
    rating: 4.8,
    chef: "Interactive Play",
    kitchen: "IP Challenges · Recognition",
    description:
      "Engage daily with interactive IP trivia challenges, seasonal community quests, milestone badges, and exclusive member rewards.",
    likes: 1380,
    ingredients: ["IP Trivia", "Member Badges", "Monthly Quests", "Reward Perks"],
    accent: "#a855f7",
    headline: "Keep your global IP instincts sharp with playful daily quizzes, friendly chapter quests, and real rewards.",
    flowTitle: "Play, Learn & Earn Recognition",
    flowNodes: [
      { step: "01", label: "Daily Quiz", detail: "2-minute global trademark & patent trivia" },
      { step: "02", label: "Community Quests", detail: "Complete helpful peer milestones" },
      { step: "03", label: "Unlock Badges", detail: "Display achievement badges on your profile" },
      { step: "04", label: "Claim Rewards", detail: "Redeem partner gifts, credits & VIP perks" },
    ],
    graphTitle: "Gamified Engagement Lift",
    graphBars: [
      { label: "Weekly Habit Retention", value: 91, note: "2-minute micro IP challenges" },
      { label: "Cross-Jurisdiction Trivia", value: 89, note: "Fun landmark cases worldwide" },
      { label: "Member Recognition & Perks", value: 93, note: "Unlockable badges & summit perks" },
    ],
    pointers: [
      {
        title: "Bite-Sized Global IP Trivia",
        summary:
          "Test your knowledge on famous brand disputes, historic patents, and quirky design registrations in crisp 2-minute challenges.",
      },
      {
        title: "Contribution Milestone Badges",
        summary:
          "Earn verified profile recognition for mentoring emerging attorneys, sharing library resources, or welcoming new chapter members.",
      },
      {
        title: "Seasonal Friendly Chapter Cups",
        summary:
          "Friendly quarterly leaderboards bring regional chapters together while keeping competition warm, collaborative, and light-hearted.",
      },
      {
        title: "Tangible Member Rewards",
        summary:
          "Active participation unlocks bonus Sally IP credits, spotlight profile boosts, and priority passes to special WIPA events.",
      },
    ],
    useCase: {
      scenario:
        "A busy IP paralegal enjoys a 2-minute morning brain-teaser before starting docket reviews.",
      outcome:
        "Her weekly WIPA trivia streak earns a 'Global Brand Historian' badge and bonus Sally IP credits used by her whole team.",
    },
  },
  {
    id: 12,
    route: "/community",
    eyebrow: "#12 · WIPA Platform Pillar",
    title: "Wellness &",
    subtitle: "Wellbeing",
    label: "Wellness & Wellbeing",
    image: "/images/features/32f.png",
    alt: "Wellness & Wellbeing",
    rating: 4.9,
    chef: "Wellbeing Circle",
    kitchen: "Mindfulness · Sustainable Careers",
    description:
      "Dedicated support for sustainable high performance—featuring guided sessions, burnout prevention talks, and peer circles.",
    likes: 1470,
    ingredients: ["Guided Sessions", "Balance Talks", "Safe Spaces", "Peer Support"],
    accent: "#2dd4bf",
    headline: "Thriving IP careers require whole-person wellbeing—built right alongside legal excellence.",
    flowTitle: "Sustainable Practice Framework",
    flowNodes: [
      { step: "01", label: "Reset Rituals", detail: "10-min guided breath & focus audio resets" },
      { step: "02", label: "Expert Talks", detail: "Legal burnout, boundary & focus coaching" },
      { step: "03", label: "Peer Circles", detail: "Safe confidential spaces for life transitions" },
      { step: "04", label: "Long-Term Thrive", detail: "Sustain peak advocacy without exhaustion" },
    ],
    graphTitle: "Wellbeing Pillars",
    graphBars: [
      { label: "Practical Micro-Resets", value: 93, note: "Designed for high-pressure docket days" },
      { label: "Confidential Peer Support", value: 96, note: "Safe circles for shared realities" },
      { label: "Sustainable Career Coaching", value: 90, note: "Thriving across decades in IP" },
    ],
    pointers: [
      {
        title: "Designed for Billable & Filing Pressure",
        summary:
          "Short 5-to-15-minute mindfulness, posture, and cognitive decompression sessions created specifically around demanding legal schedules.",
      },
      {
        title: "Candid Career Transition Circles",
        summary:
          "Supportive peer groups navigating maternity return, partner intensity, neurodiversity in law, or menopause in leadership.",
      },
      {
        title: "Executive Resilience Coaches",
        summary:
          "Monthly sessions with legal wellbeing specialists covering boundary setting, imposter syndrome, and confident delegation.",
      },
      {
        title: "Whole-Person Alliance Culture",
        summary:
          "Normalizes ambition paired with sustainability so women stay in—and reshape—senior IP leadership for the long run.",
      },
    ],
    useCase: {
      scenario:
        "During an intense office-action and opposition filing week, a senior associate feels acute cognitive fatigue.",
      outcome:
        "She takes a 10-minute reset audio and joins Friday's 'Boundaries in IP Practice' circle, feeling grounded and supported.",
    },
  },
  {
    id: 13,
    route: "/plans",
    eyebrow: "#13 · WIPA Platform Pillar",
    title: "Exclusive Member",
    subtitle: "Benefits",
    label: "Exclusive Member Benefits",
    image: "/images/features/33f.png",
    alt: "Exclusive Member Benefits",
    rating: 4.9,
    chef: "Founding Perks",
    kitchen: "Partner Discounts · Priority Access",
    description:
      "Unlock partner perks, conference fee reductions, complimentary legal tools, and priority invitations reserved for WIPA members.",
    likes: 1750,
    ingredients: ["Partner Perks", "Event Discounts", "Sally IP Basic", "VIP Priority"],
    accent: "#4ade80",
    headline: "Tangible software, conference, and partner perks that return multiples on annual membership.",
    flowTitle: "Unlocking Your Member Perks",
    flowNodes: [
      { step: "01", label: "Activate WIPA", detail: "Founding or Full Annual Membership" },
      { step: "02", label: "Claim Tech Perks", detail: "Activate Sally IP Basic & partner tools" },
      { step: "03", label: "Conference Rates", detail: "Apply WIPA codes on global events" },
      { step: "04", label: "Net ROI Value", detail: "Annual savings exceed membership fee" },
    ],
    graphTitle: "Member Benefit Value",
    graphBars: [
      { label: "Complimentary AI Tool Value", value: 100, note: "Sally IP Basic included free" },
      { label: "Summit & Training Discounts", value: 92, note: "Preferred WIPW & partner pricing" },
      { label: "Executive Founding Status", value: 95, note: "Locked-in founding cohort perks" },
    ],
    pointers: [
      {
        title: "Included Sally IP Basic Subscription",
        summary:
          "Receive complimentary access to Sally IP (worth more than standalone subscriptions) directly bundled with your WIPA membership.",
      },
      {
        title: "Preferred Global Conference & Training Rates",
        summary:
          "Save on Women's IP World passes, accredited IP workshops, and curated partner legal-tech platforms worldwide.",
      },
      {
        title: "Curated Partner Marketplace",
        summary:
          "Enjoy negotiated member pricing on docketing partners, legal translation services, leadership coaching, and publication packages.",
      },
      {
        title: "Founding Member Recognition",
        summary:
          "Join the inaugural Founding Cohort with permanent Founding recognition and priority consideration for regional initiatives.",
      },
    ],
    useCase: {
      scenario:
        "An independent patent strategist evaluates whether WIPA membership delivers immediate practical ROI.",
      outcome:
        "Between included Sally IP Basic credits and one conference discount, the membership pays for itself within her very first quarter.",
    },
  },
  {
    id: 14,
    route: "/contact",
    eyebrow: "#14 · WIPA Platform Pillar",
    title: "Platform Personalisation",
    subtitle: "& Support",
    label: "Platform Personalisation & Support",
    image: "/images/features/34f.png",
    alt: "Platform Personalisation & Support",
    rating: 4.9,
    chef: "Tailored Concierge",
    kitchen: "Smart Feeds · Member Care",
    description:
      "Personalize notifications, practice topics, and preferred languages while getting responsive help from our dedicated support team.",
    likes: 1590,
    ingredients: ["Custom Feed", "Language Prefs", "Smart Alerts", "Concierge Help"],
    accent: "#fb7185",
    headline: "Your workspace adapts to your exact IP practice, timezone, and language—backed by human concierge care.",
    flowTitle: "Tailored Workspace Flow",
    flowNodes: [
      { step: "01", label: "Set Preferences", detail: "Choose IP specialties, hubs & language" },
      { step: "02", label: "Smart Feed Curation", detail: "Surface only relevant updates & roles" },
      { step: "03", label: "Digest Controls", detail: "Zero inbox noise—daily or weekly summaries" },
      { step: "04", label: "Concierge Support", detail: "Direct human assistance whenever needed" },
    ],
    graphTitle: "Control & Support Quality",
    graphBars: [
      { label: "Signal-to-Noise Relevance", value: 95, note: "Topic-filtered feeds & alerts" },
      { label: "Notification Granularity", value: 93, note: "Quiet focus during deadlines" },
      { label: "Dedicated Member Support", value: 97, note: "Fast human onboarding & help" },
    ],
    pointers: [
      {
        title: "Custom Topic & Jurisdiction Feeds",
        summary:
          "Follow strictly what fuels your practice—whether AI Patents in Europe, Brand Protection in LATAM, or In-House Strategy.",
      },
      {
        title: "Saved Language & Bridge Defaults",
        summary:
          "Lock in your preferred reading language once and let the platform remember how you work across mobile and desktop.",
      },
      {
        title: "Noise-Free Notification Controls",
        summary:
          "Pause alerts during high-stakes hearings or batch them into a crisp weekly digest so WIPA respects your deep-work focus.",
      },
      {
        title: "Human Concierge Support",
        summary:
          "Reach our member team directly for profile setup, enterprise firm onboarding, mentorship matching questions, or billing assistance.",
      },
    ],
    useCase: {
      scenario:
        "A busy General Counsel joins WIPA but worries another platform will flood her inbox with irrelevant notifications.",
      outcome:
        "She sets personalized In-House + Spanish Bridge + Weekly Digest preferences in two minutes—getting pure signal with concierge onboarding.",
    },
  },
];
