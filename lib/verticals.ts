import type { ServiceIconName } from "@/components/verticals/service-icons";

export type OverviewSegment = {
  text: string;
  accent?: boolean;
};

export type FunnelRow = {
  stage: string;
  channels: string;
  tone: "dark" | "slate" | "primary" | "cream";
};

export type VerticalPillar = {
  index: string;
  title: string;
  description: string;
};

export type VerticalCapability = {
  index: string;
  icon: ServiceIconName;
  title: string;
  description: string;
};

export type GrowthPathStage = {
  num: string;
  label: string;
  title: string;
  description: string;
  chips: string[];
};

export type ProcessStep = {
  index: string;
  title: string;
  description: string;
  highlight?: boolean;
};

export type VerticalFaq = {
  question: string;
  answer: string;
};

export type VerticalDetail = {
  heroLines: [string, string, string];
  heroDescription: string;
  heroCta: string;
  funnelTitle: string;
  funnelCaption: string;
  funnelRows: FunnelRow[];
  marqueeItems: string[];
  overviewSegments: OverviewSegment[];
  pillars: [VerticalPillar, VerticalPillar, VerticalPillar];
  capabilitiesLead: string;
  capabilitiesAccent: string;
  capabilitiesIntro: string;
  capabilities: VerticalCapability[];
  growthPathLead: string;
  growthPathAccent: string;
  growthPathIntro: string;
  growthPathStages: [
    GrowthPathStage,
    GrowthPathStage,
    GrowthPathStage,
    GrowthPathStage,
    GrowthPathStage,
  ];
  processLead: string;
  processAccent: string;
  processSteps: ProcessStep[];
  faqs: VerticalFaq[];
};

export type Vertical = {
  slug: string;
  index: string;
  roman: string;
  title: string;
  description: string;
  image: string;
  chips: string[];
  tags: string[];
  contentHtml: string;
  detail: VerticalDetail;
};

export const VERTICALS: Vertical[] = [
  {
    slug: "digital-marketing",
    index: "01",
    roman: "(I)",
    title: "Digital Marketing",
    description:
      "Performance campaigns, lead generation, awareness and smart retargeting.",
    image: "/images/ecosystem-digital.jpg",
    chips: [
      "Google Ads",
      "Meta",
      "YouTube",
      "LinkedIn",
      "X",
      "Programmatic",
      "OTT",
      "Geofencing",
      "Taboola",
    ],
    tags: ["Performance", "Lead Gen", "Retargeting"],
    contentHtml: `
      <h2>Full-Funnel Digital Growth</h2>
      <p>We design and manage measurable digital ecosystems built around pipeline, revenue, and brand recall.</p>
    `,
    detail: {
      heroLines: ["Be found.", "Be chosen.", "Grow."],
      heroDescription:
        "Performance ads, search, social and content — planned around one goal: measurable business growth.",
      heroCta: "Plan my campaign",
      funnelTitle: "Your Growth Funnel",
      funnelCaption:
        "Every rupee tracked — from first impression to final enquiry.",
      funnelRows: [
        {
          stage: "Reach",
          channels: "YouTube · Display · OTT",
          tone: "dark",
        },
        {
          stage: "Engage",
          channels: "Social · Native",
          tone: "slate",
        },
        {
          stage: "Convert",
          channels: "Search · Leads",
          tone: "primary",
        },
        {
          stage: "Retain",
          channels: "Remarketing",
          tone: "cream",
        },
      ],
      marqueeItems: [
        "Google Ads",
        "Meta Ads",
        "YouTube",
        "SEO",
        "LinkedIn",
        "Programmatic",
        "OTT / CTV",
      ],
      overviewSegments: [
        {
          text: "Your customers search, scroll and decide online. We make sure your brand shows up at ",
        },
        { text: "every step", accent: true },
        { text: " — and turns that attention into real enquiries." },
      ],
      pillars: [
        {
          index: "01",
          title: "Visibility",
          description: "Be seen by the right audience, in the right place.",
        },
        {
          index: "02",
          title: "Qualified leads",
          description: "Enquiries from real buyers — not just clicks.",
        },
        {
          index: "03",
          title: "Lasting growth",
          description: "Retarget, retain and keep improving every month.",
        },
      ],
      capabilitiesLead: "Everything you need",
      capabilitiesAccent: "to grow online.",
      capabilitiesIntro:
        "Twelve services, one team — every channel working towards the same goal.",
      capabilities: [
        {
          index: "01",
          icon: "search",
          title: "Google Search & Display",
          description:
            "Show up the moment people search for what you sell.",
        },
        {
          index: "02",
          icon: "megaphone",
          title: "Meta & Instagram Ads",
          description: "Scroll-stopping ads aimed at the right audience.",
        },
        {
          index: "03",
          icon: "play",
          title: "YouTube & Video Ads",
          description: "Short video stories that build recall and trust.",
        },
        {
          index: "04",
          icon: "briefcase",
          title: "LinkedIn & B2B Ads",
          description:
            "Reach decision-makers by role, company and industry.",
        },
        {
          index: "05",
          icon: "code",
          title: "Technical & On-page SEO",
          description: "A fast, well-built site that search engines love.",
        },
        {
          index: "06",
          icon: "target",
          title: "Keyword & Competitor Research",
          description:
            "Know what buyers search for — and who you compete with.",
        },
        {
          index: "07",
          icon: "message",
          title: "Social Media Management",
          description:
            "Content calendars, posting and community handled for you.",
        },
        {
          index: "08",
          icon: "layout",
          title: "Landing Pages & CRO",
          description: "Pages designed to turn visitors into enquiries.",
        },
        {
          index: "09",
          icon: "funnel",
          title: "Lead Generation & CRM",
          description:
            "Every lead captured, tracked and passed to your sales team.",
        },
        {
          index: "10",
          icon: "tv",
          title: "Programmatic & OTT",
          description:
            "Premium apps, sites and streaming screens — one buy.",
        },
        {
          index: "11",
          icon: "geofence",
          title: "Geofencing & Local Targeting",
          description: "Reach people near your site, store or event.",
        },
        {
          index: "12",
          icon: "chart",
          title: "Analytics, Reporting & ORM",
          description: "Clear dashboards and a reputation that stays protected.",
        },
      ],
      growthPathLead: "From first look to",
      growthPathAccent: "loyal customer.",
      growthPathIntro:
        "Growth isn't about chasing clicks. It's a path — visibility becomes interest, interest becomes trust, and trust becomes business.",
      growthPathStages: [
        {
          num: "1",
          label: "Stage 01",
          title: "Awareness",
          description: "Get discovered by people who don't know you yet.",
          chips: ["YouTube", "Display", "OTT"],
        },
        {
          num: "2",
          label: "Stage 02",
          title: "Interest",
          description: "Spark curiosity with content worth stopping for.",
          chips: ["Instagram", "Reels", "Native ads"],
        },
        {
          num: "3",
          label: "Stage 03",
          title: "Consideration",
          description: "Stay in front of buyers while they compare options.",
          chips: ["Search", "Social", "Retargeting"],
        },
        {
          num: "4",
          label: "Stage 04",
          title: "Conversion",
          description: "Turn interest into enquiries, calls and site visits.",
          chips: ["Search ads", "Lead forms", "Landing pages"],
        },
        {
          num: "5",
          label: "Stage 05",
          title: "Loyalty",
          description: "Keep customers engaged — and talking about you.",
          chips: ["Remarketing", "Social", "ORM"],
        },
      ],
      processLead: "Simple process.",
      processAccent: "Clear results.",
      processSteps: [
        {
          index: "01",
          title: "Discover",
          description: "Audit your current presence, goals and competitors.",
        },
        {
          index: "02",
          title: "Plan",
          description: "Pick audiences, channels and a clear budget split.",
        },
        {
          index: "03",
          title: "Create",
          description: "Ads, content and landing pages made in-house.",
        },
        {
          index: "04",
          title: "Launch & optimise",
          description: "Go live, test and refine bids and creatives daily.",
          highlight: true,
        },
        {
          index: "05",
          title: "Report",
          description: "Transparent reports — you see exactly what we see.",
        },
      ],
      faqs: [
        {
          question: "How soon will we see results?",
          answer:
            "Paid campaigns start bringing traffic as soon as they go live. SEO builds steadily over a few months. You'll see progress reports from week one.",
        },
        {
          question: "What budget do I need?",
          answer:
            "Budgets scale to your category, target geography and revenue goal. After a quick discovery call, we recommend a phased split across search, social and retargeting with clear benchmarks before you commit.",
        },
        {
          question: "Which platforms will you use?",
          answer:
            "We select only the channels where your buyers actively spend time — spanning Google, Meta, YouTube, LinkedIn, X, programmatic display, OTT/CTV and native networks.",
        },
        {
          question: "Do you create the ads and content too?",
          answer:
            "Yes. Our in-house writers, designers and video editors produce ad copy, static carousels, short-form Reels and dedicated landing pages so testing never slows down.",
        },
        {
          question: "How will I track performance?",
          answer:
            "Every campaign connects to a clean reporting dashboard covering spend, impressions, qualified leads, cost per acquisition and return on ad spend — reviewed with your team every week.",
        },
      ],
    },
  },
  {
    slug: "brand-strategy-creatives",
    index: "02",
    roman: "(II)",
    title: "Brand Strategy & Creatives",
    description:
      "Powerful brand stories through strategic thinking and compelling creative.",
    image: "/images/who-we-are-pdf.jpg",
    chips: [
      "Brand Identity",
      "Visual Systems",
      "Storytelling",
      "Art Direction",
      "Campaign Films",
      "Copywriting",
    ],
    tags: ["Positioning", "Design", "Films"],
    contentHtml: `
      <h2>Strategy That Shapes Recognition</h2>
      <p>A strong brand compounds the return on every marketing rupee.</p>
    `,
    detail: {
      heroLines: ["Stand clear.", "Look sharp.", "Last."],
      heroDescription:
        "Positioning, visual identity and campaign storytelling crafted so people recognize you before reading your logo.",
      heroCta: "Shape my brand",
      funnelTitle: "Your Brand System",
      funnelCaption:
        "Every touchpoint aligned — from strategy deck to flagship film.",
      funnelRows: [
        { stage: "Audit", channels: "Market · Competitors", tone: "dark" },
        { stage: "Define", channels: "Positioning · Voice", tone: "slate" },
        { stage: "Design", channels: "Identity · Systems", tone: "primary" },
        { stage: "Launch", channels: "Films · Campaigns", tone: "cream" },
      ],
      marqueeItems: [
        "Brand Strategy",
        "Visual Identity",
        "Copywriting",
        "Art Direction",
        "Campaign Films",
        "Packaging",
        "Design Systems",
      ],
      overviewSegments: [
        {
          text: "A memorable brand lowers the cost of every ad you run. We turn business ambition into ",
        },
        { text: "distinctive identity", accent: true },
        { text: " and storytelling built to stay unmistakable across every screen and space." },
      ],
      pillars: [
        {
          index: "01",
          title: "Clarity",
          description: "A sharp position that cuts cleanly through crowded markets.",
        },
        {
          index: "02",
          title: "Consistency",
          description: "Visual and verbal rules that scale across every channel.",
        },
        {
          index: "03",
          title: "Recall",
          description: "Creative ideas audiences recognize on sight and remember.",
        },
      ],
      capabilitiesLead: "Strategy, identity and",
      capabilitiesAccent: "creative craft.",
      capabilitiesIntro:
        "Twelve disciplines working together under one senior creative desk.",
      capabilities: [
        { index: "01", icon: "compass", title: "Brand Positioning", description: "Define the exact territory your brand owns in the market." },
        { index: "02", icon: "pen", title: "Naming & Taglines", description: "Sharp brand names and verbal hooks built to stick." },
        { index: "03", icon: "palette", title: "Visual Identity Systems", description: "Logos, palettes, typography and grid rules made to endure." },
        { index: "04", icon: "file", title: "Brand Guidelines", description: "Practical playbooks keeping internal and vendor teams aligned." },
        { index: "05", icon: "brand-grid", title: "Social Design Templates", description: "Modular campaign kits built for rapid weekly publishing." },
        { index: "06", icon: "film", title: "Campaign Films & TVCs", description: "Scripting, casting, direction and post-production end to end." },
        { index: "07", icon: "camera", title: "Product & Brand Shoots", description: "Art-directed photography capturing real texture and mood." },
        { index: "08", icon: "message", title: "Brand Voice & Copywriting", description: "Headlines, web copy and manifests written with conviction." },
        { index: "09", icon: "layers", title: "Packaging & Print Design", description: "Tactile collateral, brochures and shelf-ready packaging." },
        { index: "10", icon: "layout", title: "Pitch Decks & Profiles", description: "Investor-ready narratives and flagship company credentials." },
        { index: "11", icon: "billboard", title: "Outdoor & Retail Creative", description: "Bold large-format artwork engineered for split-second recall." },
        { index: "12", icon: "sparkles", title: "Launch Toolkits", description: "Cohesive multi-channel asset suites ready for go-live day." },
      ],
      growthPathLead: "From raw idea to",
      growthPathAccent: "iconic presence.",
      growthPathIntro:
        "Great brands aren't decorated at the end. They're built step by step — truth shapes voice, voice shapes design, and design earns memory.",
      growthPathStages: [
        { num: "1", label: "Stage 01", title: "Discovery", description: "Uncover audience truths, friction and category blind spots.", chips: ["Audits", "Interviews", "Benchmarks"] },
        { num: "2", label: "Stage 02", title: "Positioning", description: "Lock your promise, narrative arc and distinct tone of voice.", chips: ["Territory", "Story", "Messaging"] },
        { num: "3", label: "Stage 03", title: "Identity", description: "Craft typography, color and signature visual systems.", chips: ["Logo", "Typography", "Palette"] },
        { num: "4", label: "Stage 04", title: "Production", description: "Bring campaigns to life across film, print and digital.", chips: ["Shoots", "Films", "Assets"] },
        { num: "5", label: "Stage 05", title: "Scale", description: "Keep every market, team and launch strictly on-brand.", chips: ["Guidelines", "Templates", "Governance"] },
      ],
      processLead: "Focused sprints.",
      processAccent: "Timeless work.",
      processSteps: [
        { index: "01", title: "Immerse", description: "Stakeholder workshops and competitive landscape mapping." },
        { index: "02", title: "Architect", description: "Define positioning, messaging pillars and creative direction." },
        { index: "03", title: "Craft", description: "Design identity routes, key visuals and campaign concepts." },
        { index: "04", title: "Produce", description: "Execute shoots, motion assets and final launch toolkits.", highlight: true },
        { index: "05", title: "Handover", description: "Deliver clean brand books and editable asset libraries." },
      ],
      faqs: [
        { question: "Can you refresh our brand without changing the logo?", answer: "Yes. Many brands retain strong logo equity and modernize typography, palette, photography direction and campaign voice to feel sharper overnight." },
        { question: "How long does a full brand identity project take?", answer: "Focused refreshes typically take 3–4 weeks. Complete strategy, identity, guidelines and launch campaign systems run 6–8 weeks depending on scope." },
        { question: "Do we get editable source files?", answer: "Every project concludes with organized Figma, Adobe, font guidance and production-ready export libraries owned by your team." },
        { question: "Do you handle video production and photography too?", answer: "Yes — we oversee concepting, casting, art direction, on-location production, editing and color grading through one creative lead." },
        { question: "Can you support ongoing monthly creative needs?", answer: "Yes. Most clients pair an identity or launch project with a monthly retainer covering campaign refreshes, social design and sales collateral." },
      ],
    },
  },
  {
    slug: "media-planning-buying",
    index: "03",
    roman: "(III)",
    title: "Media Planning & Buying",
    description:
      "Planning and negotiation across TV, print, radio, outdoor, digital and cinema.",
    image: "/images/ecosystem-media-pdf.jpg",
    chips: [
      "Television",
      "Print",
      "Radio",
      "OOH & Hoardings",
      "Transit",
      "Cinema",
      "Programmatic",
    ],
    tags: ["TV & Print", "OOH", "Cinema"],
    contentHtml: `
      <h2>Integrated Reach, Sharper Negotiation</h2>
      <p>Plan and buy media across traditional and digital environments as one unified plan.</p>
    `,
    detail: {
      heroLines: ["Right place.", "Right price.", "Maximum reach."],
      heroDescription:
        "Integrated planning and sharp negotiation across TV, print, radio, OOH, cinema and digital — zero wasted impressions.",
      heroCta: "Plan my media mix",
      funnelTitle: "Your Media Mix",
      funnelCaption:
        "Traditional stature synced with digital precision in one schedule.",
      funnelRows: [
        { stage: "Mass", channels: "TV · Print · OOH", tone: "dark" },
        { stage: "Local", channels: "Radio · Transit · Cinema", tone: "slate" },
        { stage: "Digital", channels: "OTT · Programmatic", tone: "primary" },
        { stage: "Verify", channels: "Proof · Audits", tone: "cream" },
      ],
      marqueeItems: [
        "Television",
        "Print Media",
        "OOH & Hoardings",
        "Metro & Transit",
        "Radio",
        "Cinema Ads",
        "Programmatic",
      ],
      overviewSegments: [
        {
          text: "Buying separate media channels in silos burns frequency and budget. We architect ",
        },
        { text: "one unified plan", accent: true },
        { text: " balancing mass authority, regional corridors and negotiated publisher rates." },
      ],
      pillars: [
        { index: "01", title: "Optimal reach", description: "Hit high-value markets without overlapping audience waste." },
        { index: "02", title: "Sharper rates", description: "Direct publisher relationships unlock prime inventory and value." },
        { index: "03", title: "Full accountability", description: "Verified proof-of-execution and transparent post-buy audits." },
      ],
      capabilitiesLead: "Every screen, street",
      capabilitiesAccent: "and publication.",
      capabilitiesIntro:
        "Unified media planning and buying across offline and digital inventory.",
      capabilities: [
        { index: "01", icon: "tv", title: "Television Buying", description: "National and regional GEC, news and sports spot planning." },
        { index: "02", icon: "newspaper", title: "Print & Dailies", description: "High-impact jackets, front pages and regional supplements." },
        { index: "03", icon: "billboard", title: "OOH & Hoardings", description: "Dominant arterial sites mapped to commuter traffic flows." },
        { index: "04", icon: "globe", title: "Airport & Transit Media", description: "Metro trains, cabs, lounges and high-dwell commuter zones." },
        { index: "05", icon: "radio", title: "FM & Radio Bursts", description: "Morning and drive-time frequency built for local recall." },
        { index: "06", icon: "film", title: "Cinema Advertising", description: "Captive multiplex screens timed with blockbuster releases." },
        { index: "07", icon: "play", title: "OTT & Connected TV", description: "Big-screen streaming reach with smart household targeting." },
        { index: "08", icon: "geofence", title: "Micro-Market Mapping", description: "Corridor-level inventory clustered around stores and sites." },
        { index: "09", icon: "chart", title: "Channel Mix Modeling", description: "Data-backed budget splits optimizing reach and effective frequency." },
        { index: "10", icon: "trending", title: "Rate Negotiation", description: "Volume leverage securing bonus spots and premier positions." },
        { index: "11", icon: "shield", title: "Proof of Execution", description: "Timestamped photos, broadcast logs and tear-sheets compiled." },
        { index: "12", icon: "file", title: "Post-Buy Audits", description: "Honest review comparing planned delivery against real outcomes." },
      ],
      growthPathLead: "From brief to",
      growthPathAccent: "verified impact.",
      growthPathIntro:
        "Smart media buying pairs market intelligence with relentless execution — planning every flight before a single insertion order is locked.",
      growthPathStages: [
        { num: "1", label: "Stage 01", title: "Market Audit", description: "Analyze audience density, transit patterns and seasonality.", chips: ["Markets", "TRP", "Footfall"] },
        { num: "2", label: "Stage 02", title: "Mix Design", description: "Allocate budgets across mass, local and digital touchpoints.", chips: ["TV", "Print", "OOH"] },
        { num: "3", label: "Stage 03", title: "Negotiation", description: "Lock preferred placements and sharp rates with publishers.", chips: ["Rates", "Positions", "Value-add"] },
        { num: "4", label: "Stage 04", title: "Flighting", description: "Launch synchronized bursts across streets, screens and feeds.", chips: ["Rollout", "Traffic", "Sync"] },
        { num: "5", label: "Stage 05", title: "Verification", description: "Audit broadcast logs, site photos and lift metrics cleanly.", chips: ["Logs", "Photos", "Post-buy"] },
      ],
      processLead: "Precision planning.",
      processAccent: "Honest buying.",
      processSteps: [
        { index: "01", title: "Brief", description: "Align markets, timing, target group and total media budget." },
        { index: "02", title: "Map", description: "Shortlist sites, publications, channels and peak flight dates." },
        { index: "03", title: "Negotiate", description: "Secure prime slots and cost efficiencies directly with partners." },
        { index: "04", title: "Execute", description: "Deploy creative specs, release orders and monitor live airing.", highlight: true },
        { index: "05", title: "Audit", description: "Deliver verified proof-of-display and post-buy savings reports." },
      ],
      faqs: [
        { question: "Can you buy regional and vernacular media across India?", answer: "Yes. We plan and negotiate across national networks plus tier-1, tier-2 and tier-3 regional print, radio, outdoor and broadcast partners." },
        { question: "Do you combine outdoor with digital campaigns?", answer: "Absolutely. Many launches synchronize arterial hoardings and metro branding with geofenced mobile display and search lift monitoring." },
        { question: "How do I verify my ads actually ran?", answer: "You receive timestamped OOH photos, newspaper tear-sheets, cinema logs and broadcast certificates alongside every post-buy summary." },
        { question: "Can you handle rapid festival or launch bursts?", answer: "Yes — direct partner relationships allow fast inventory locks for product unveilings, real estate phases and seasonal retail peaks." },
        { question: "Are rates transparent?", answer: "Completely. We share clear line-item plans showing placements, durations, negotiated rates and added value before approval." },
      ],
    },
  },
  {
    slug: "public-relations",
    index: "04",
    roman: "(IV)",
    title: "Public Relations",
    description:
      "Press coverage, reputation building, media relations and brand communication.",
    image: "/images/ecosystem-pr-pdf.jpg",
    chips: [
      "Press Releases",
      "Media Relations",
      "Corporate PR",
      "Crisis Comms",
      "ORM",
      "Thought Leadership",
    ],
    tags: ["Media Coverage", "Corporate PR", "ORM"],
    contentHtml: `
      <h2>Earned Credibility That Lasts</h2>
      <p>Shape executive narratives, earn editorial coverage, and protect brand reputation.</p>
    `,
    detail: {
      heroLines: ["Earn trust.", "Lead dialogue.", "Protect it."],
      heroDescription:
        "Editorial coverage, executive positioning and reputation communications engineered for lasting third-party credibility.",
      heroCta: "Build our narrative",
      funnelTitle: "Your Trust Engine",
      funnelCaption:
        "Consistent stories and credible voices that build lasting authority.",
      funnelRows: [
        { stage: "Story", channels: "Angles · Press Kits", tone: "dark" },
        { stage: "Pitch", channels: "Dailies · Broadcast", tone: "slate" },
        { stage: "Amplify", channels: "Features · Panels", tone: "primary" },
        { stage: "Shield", channels: "ORM · Crisis Comms", tone: "cream" },
      ],
      marqueeItems: [
        "Press Releases",
        "Media Relations",
        "Corporate PR",
        "Thought Leadership",
        "Crisis Comms",
        "ORM",
        "Interviews",
      ],
      overviewSegments: [
        {
          text: "Advertising buys attention, while earned press builds ",
        },
        { text: "deep credibility.", accent: true },
        { text: " We shape narratives journalists want to publish and safeguard trust before, during and after big moments." },
      ],
      pillars: [
        { index: "01", title: "Authority", description: "Credible editorial voices validating your brand promise." },
        { index: "02", title: "Visibility", description: "Consistent presence across business, trade and digital media." },
        { index: "03", title: "Resilience", description: "Calm, prepared communications whenever scrutiny arrives." },
      ],
      capabilitiesLead: "Communications built",
      capabilitiesAccent: "for credibility.",
      capabilitiesIntro:
        "Twelve PR capabilities protecting reputation and driving earned share of voice.",
      capabilities: [
        { index: "01", icon: "newspaper", title: "Press Release Drafting", description: "Newsroom-ready stories crafted around timely, factual hooks." },
        { index: "02", icon: "users", title: "Media Relations", description: "Direct outreach to journalists, editors and industry beat writers." },
        { index: "03", icon: "mic", title: "Founder Profiling", description: "Feature interviews, podcasts and leadership spotlight pieces." },
        { index: "04", icon: "file", title: "Authored Articles & Op-eds", description: "Insightful columns cementing category expertise in trade press." },
        { index: "05", icon: "briefcase", title: "Corporate & Financial PR", description: "Funding rounds, partnerships, expansion and milestone announcements." },
        { index: "06", icon: "shield", title: "Crisis Communications", description: "Rapid-response playbooks and disciplined stakeholder holding lines." },
        { index: "07", icon: "search", title: "Online Reputation (ORM)", description: "Sentiment tracking, review health and search narrative balance." },
        { index: "08", icon: "megaphone", title: "Press Conferences", description: "Seamless media invites, kits, moderation and coverage follow-up." },
        { index: "09", icon: "globe", title: "Regional & Vernacular PR", description: "Localized narratives tailored to high-growth regional markets." },
        { index: "10", icon: "sparkles", title: "Awards & Speaking", description: "Curated jury submissions, keynote pitches and panel placements." },
        { index: "11", icon: "message", title: "Spokesperson Training", description: "Sharp media coaching keeping tough interviews calm and focused." },
        { index: "12", icon: "chart", title: "Coverage & Sentiment Reports", description: "Clear share-of-voice tracking and editorial reach summaries." },
      ],
      growthPathLead: "From quiet brand to",
      growthPathAccent: "trusted voice.",
      growthPathIntro:
        "Reputation compounds quietly over time — thoughtful story angles earn features, features earn trust, and trust lowers every sales barrier.",
      growthPathStages: [
        { num: "1", label: "Stage 01", title: "Audit", description: "Benchmark share of voice, press perception and white space.", chips: ["Sentiment", "Peers", "Audit"] },
        { num: "2", label: "Stage 02", title: "Narrative", description: "Craft authentic newsroom angles and leadership storylines.", chips: ["Angles", "Press kit", "Quotes"] },
        { num: "3", label: "Stage 03", title: "Outreach", description: "Pitch editors across print, digital, TV and trade beats.", chips: ["Dailies", "Trade", "TV"] },
        { num: "4", label: "Stage 04", title: "Authority", description: "Turn placements into speaking slots, panels and sales proof.", chips: ["Op-eds", "Panels", "Awards"] },
        { num: "5", label: "Stage 05", title: "Protection", description: "Monitor sentiment continuously and respond rapidly to risk.", chips: ["ORM", "Monitoring", "Playbooks"] },
      ],
      processLead: "Sharp narratives.",
      processAccent: "Earned respect.",
      processSteps: [
        { index: "01", title: "Listen", description: "Audit existing perception, brand proof and key competitors." },
        { index: "02", title: "Frame", description: "Build editorial calendars and timely spokesperson storylines." },
        { index: "03", title: "Pitch", description: "Engage targeted national, business and regional journalists." },
        { index: "04", title: "Amplify", description: "Coordinate interviews, events and earned-to-social repackaging.", highlight: true },
        { index: "05", title: "Monitor", description: "Track coverage quality, reach and real-time brand sentiment." },
      ],
      faqs: [
        { question: "Can you guarantee coverage in specific publications?", answer: "No ethical PR agency guarantees editorial decisions — instead we craft genuinely newsworthy angles and leverage strong journalist relationships to earn consistent, credible placements." },
        { question: "Do you handle urgent crisis situations?", answer: "Yes. Senior advisors mobilize quickly to align facts, prepare holding statements and manage press and online sentiment calmly." },
        { question: "How do you measure PR success?", answer: "We report publication tier, estimated reach, message pull-through, sentiment shift, share of voice and downstream web/search lift." },
        { question: "Can PR support product or real estate launches?", answer: "Yes — pre-launch teasers, press previews and founder interviews build trust right as performance and outdoor campaigns hit peak spend." },
        { question: "Do you work with regional media across India?", answer: "Yes. We maintain active media desks across Hindi, English and key regional publications and digital newsrooms." },
      ],
    },
  },
  {
    slug: "celebrity-influencer",
    index: "05",
    roman: "(V)",
    title: "Celebrity & Influencer",
    description:
      "Connecting brands with creators and celebrities through endorsements and partnerships.",
    image: "/images/ecosystem-celebrity-pdf.jpg",
    chips: [
      "Creators",
      "Celebrities",
      "Reels & Shorts",
      "Endorsements",
      "UGC Campaigns",
      "Talent Mgmt",
    ],
    tags: ["Creators", "Endorsements", "Content"],
    contentHtml: `
      <h2>Authentic Voices at Cultural Scale</h2>
      <p>Connect brands with vetted creators and celebrities driving genuine trust and lift.</p>
    `,
    detail: {
      heroLines: ["Real voices.", "Real trust.", "Cultural scale."],
      heroDescription:
        "Vetted creators, niche experts and celebrity partnerships structured for authenticity, usage rights and measurable lift.",
      heroCta: "Book my creators",
      funnelTitle: "Your Creator Engine",
      funnelCaption:
        "From talent vetting to paid whitelisting — every deliverable tracked.",
      funnelRows: [
        { stage: "Shortlist", channels: "Vetting · Fit", tone: "dark" },
        { stage: "Brief", channels: "Hooks · Scripts", tone: "slate" },
        { stage: "Publish", channels: "Reels · Shorts · TV", tone: "primary" },
        { stage: "Scale", channels: "UGC · Whitelisting", tone: "cream" },
      ],
      marqueeItems: [
        "Creators",
        "Celebrities",
        "Reels & Shorts",
        "Endorsements",
        "UGC Content",
        "Whitelisting",
        "Regional Talent",
      ],
      overviewSegments: [
        {
          text: "Audiences trust people long before logos. We pair your brand with ",
        },
        { text: "authentic voices", accent: true },
        { text: " that spark real conversations — and turn top-performing content into high-converting ads." },
      ],
      pillars: [
        { index: "01", title: "True fit", description: "Data-vetted talent matching your buyers, not vanity counts." },
        { index: "02", title: "Native craft", description: "Stories that feel natural inside every creator's real feed." },
        { index: "03", title: "Paid longevity", description: "Usage rights unlocking winning creator clips for acquisition." },
      ],
      capabilitiesLead: "Creator partnerships",
      capabilitiesAccent: "built to convert.",
      capabilitiesIntro:
        "End-to-end talent strategy, negotiation, production and performance tracking.",
      capabilities: [
        { index: "01", icon: "creator", title: "Celebrity Endorsements", description: "Strategic brand ambassadors, contracts and full rollout plans." },
        { index: "02", icon: "users", title: "Creator Discovery & Vetting", description: "Audience authenticity, engagement and brand-safety screening." },
        { index: "03", icon: "video", title: "Reels & Shorts Campaigns", description: "High-retention vertical storytelling driving discovery and saves." },
        { index: "04", icon: "share", title: "Regional Influencer Pods", description: "Hyper-local voices speaking regional languages naturally." },
        { index: "05", icon: "camera", title: "UGC Production Networks", description: "Authentic product testimonials built for paid social testing." },
        { index: "06", icon: "pen", title: "Creative Briefing & Hooks", description: "Flexible story frameworks keeping messages sharp yet natural." },
        { index: "07", icon: "briefcase", title: "Contract & Rights Negotiation", description: "Transparent exclusivity, licensing and deliverable agreements." },
        { index: "08", icon: "zap", title: "Paid Whitelisting & Spark", description: "Boost top organic creator posts directly to high-intent buyers." },
        { index: "09", icon: "stage", title: "Launch Seeding & Events", description: "Curated unboxing kits and VIP creator experiences on ground." },
        { index: "10", icon: "shield", title: "Brand Safety & Compliance", description: "Clear disclosure checks and pre-publish creative approvals." },
        { index: "11", icon: "message", title: "End-to-End Coordination", description: "One desk managing shoots, edits, timelines and payouts." },
        { index: "12", icon: "chart", title: "Attribution & Lift Reports", description: "Trackable links, promo codes, views, saves and sales lift." },
      ],
      growthPathLead: "From first mention to",
      growthPathAccent: "sold-out buzz.",
      growthPathIntro:
        "Effective creator marketing blends credibility with repeatability — vetting the right voices, empowering their craft and amplifying winners.",
      growthPathStages: [
        { num: "1", label: "Stage 01", title: "Discovery", description: "Screen niche, macro and regional creators for true audience fit.", chips: ["Fit", "Safety", "Reach"] },
        { num: "2", label: "Stage 02", title: "Alignment", description: "Lock fees, usage rights, timelines and creative guardrails.", chips: ["Contracts", "Rights", "Brief"] },
        { num: "3", label: "Stage 03", title: "Creation", description: "Review drafts and approve authentic, thumb-stopping content.", chips: ["Reels", "Shorts", "UGC"] },
        { num: "4", label: "Stage 04", title: "Amplify", description: "Launch synchronized drops and boost winners via paid social.", chips: ["Drops", "Spark ads", "Whitelisting"] },
        { num: "5", label: "Stage 05", title: "Measure", description: "Quantify reach, engagement quality, clicks and conversions.", chips: ["Codes", "UTMs", "ROAS"] },
      ],
      processLead: "Vetted talent.",
      processAccent: "Seamless drops.",
      processSteps: [
        { index: "01", title: "Profile", description: "Define audience personas, tone, languages and campaign goals." },
        { index: "02", title: "Shortlist", description: "Present audited talent mixes with transparent cost estimates." },
        { index: "03", title: "Produce", description: "Brief creators, coordinate shoots and streamline approvals." },
        { index: "04", title: "Launch", description: "Execute staggered publishing waves and paid whitelisting.", highlight: true },
        { index: "05", title: "Report", description: "Summarize deliverables, engagement quality and conversion lift." },
      ],
      faqs: [
        { question: "How do you avoid fake followers or bots?", answer: "We audit audience geography, comment quality, engagement consistency and historical brand collaborations before shortlisting any creator." },
        { question: "Can we reuse creator videos in our paid ads?", answer: "Yes — we negotiate explicit digital usage rights and whitelisting permissions upfront so winning content fuels your performance funnel." },
        { question: "Do you manage both micro creators and celebrities?", answer: "Yes. We run high-volume regional creator cohorts alongside major celebrity endorsements and flagship brand ambassador deals." },
        { question: "How long does it take to launch a creator wave?", answer: "Creator campaigns typically go from brief to live posts in 2–3 weeks; celebrity endorsements vary based on talent schedules and shoots." },
        { question: "Can creators attend our live launches?", answer: "Absolutely — we coordinate VIP invites, content deliverables, red-carpet coverage and on-site capture seamlessly with our Events team." },
      ],
    },
  },
  {
    slug: "event-management",
    index: "06",
    roman: "(VI)",
    title: "Event Management",
    description:
      "Conceptualising, planning and executing events that leave a lasting brand impact.",
    image: "/images/ecosystem-event-pdf.jpg",
    chips: [
      "Product Launches",
      "Corporate Events",
      "Exhibitions",
      "Activations",
      "Conferences",
      "Stage Design",
    ],
    tags: ["Launches", "Activations", "Exhibitions"],
    contentHtml: `
      <h2>Experiences Built to Be Remembered</h2>
      <p>Turn abstract brand promises into live experiences audiences touch and share.</p>
    `,
    detail: {
      heroLines: ["Stage bold.", "Move crowds.", "Be remembered."],
      heroDescription:
        "Concept, fabrication, show calling and post-event amplification for launches, summits, exhibitions and brand activations.",
      heroCta: "Plan my event",
      funnelTitle: "Your Event Flow",
      funnelCaption:
        "Every cue rehearsed — from spatial sketch to post-event film.",
      funnelRows: [
        { stage: "Concept", channels: "Theme · 3D Design", tone: "dark" },
        { stage: "Build", channels: "Stage · AV · Permits", tone: "slate" },
        { stage: "Show", channels: "Live · Hospitality", tone: "primary" },
        { stage: "Echo", channels: "PR · Reels · Leads", tone: "cream" },
      ],
      marqueeItems: [
        "Product Launches",
        "Corporate Summits",
        "Exhibitions",
        "Brand Activations",
        "Stage Design",
        "AV Production",
        "Experiential",
      ],
      overviewSegments: [
        {
          text: "People remember what they live through. We design and execute ",
        },
        { text: "unforgettable spaces", accent: true },
        { text: " that excite rooms on show day and generate months of PR and social momentum afterward." },
      ],
      pillars: [
        { index: "01", title: "Spatial craft", description: "Stages, booths and lighting designed unmistakably around you." },
        { index: "02", title: "Calm execution", description: "Seasoned production leads running every minute to the cue." },
        { index: "03", title: "Lasting echo", description: "Capture crews turning one live evening into quarter-long content." },
      ],
      capabilitiesLead: "From blueprint to",
      capabilitiesAccent: "standing ovation.",
      capabilitiesIntro:
        "Twelve production capabilities delivered under one accountable desk.",
      capabilities: [
        { index: "01", icon: "stage", title: "Stage & Spatial Design", description: "Architectural 3D layouts, lighting plots and bold reveals." },
        { index: "02", icon: "sparkles", title: "Product Launches", description: "Press-ready unveilings engineered for buzz and media pickup." },
        { index: "03", icon: "briefcase", title: "Corporate Summits", description: "Multi-track conferences, delegate flows and speaker handling." },
        { index: "04", icon: "brand-grid", title: "Exhibition Stalls & Pavilions", description: "Custom fabrication designed to pull heavy trade-show footfall." },
        { index: "05", icon: "geofence", title: "On-Ground Activations", description: "Interactive pop-ups across malls, campuses and city hubs." },
        { index: "06", icon: "tv", title: "AV, LED & Sound Engineering", description: "Concert-grade visuals, crisp acoustics and live backup rigs." },
        { index: "07", icon: "users", title: "Hospitality & Guest Desk", description: "Seamless RSVPs, VIP check-ins, travel and concierge support." },
        { index: "08", icon: "mic", title: "Emcees & Entertainment", description: "Curated hosts, keynote speakers and headline live performances." },
        { index: "09", icon: "video", title: "Live Capture & Aftermovies", description: "Multi-cam edits, same-day Reels and polished highlight films." },
        { index: "10", icon: "shield", title: "Permissions & Safety", description: "Venue approvals, structural checks, security and crowd plans." },
        { index: "11", icon: "megaphone", title: "PR & Creator Integration", description: "Synchronized media desks and shareable photo installations." },
        { index: "12", icon: "chart", title: "Lead Capture & Analytics", description: "QR check-ins, booth dwell tracking and event ROI reporting." },
      ],
      growthPathLead: "From first sketch to",
      growthPathAccent: "lasting echo.",
      growthPathIntro:
        "A great event succeeds twice — once inside the room, and again across every clip, headline and lead generated after the lights go down.",
      growthPathStages: [
        { num: "1", label: "Stage 01", title: "Concept", description: "Shape theme, spatial flow and signature reveal moments.", chips: ["3D renders", "Theme", "Mood"] },
        { num: "2", label: "Stage 02", title: "Engineering", description: "Lock venues, vendors, fabrication, permits and AV specs.", chips: ["Venue", "AV", "Permits"] },
        { num: "3", label: "Stage 03", title: "Rehearsal", description: "Test cues, sound, lighting and VIP hospitality run sheets.", chips: ["Tech run", "Cues", "Backups"] },
        { num: "4", label: "Stage 04", title: "Showtime", description: "Execute smoothly on ground with zero guest friction.", chips: ["Live desk", "Guests", "Press"] },
        { num: "5", label: "Stage 05", title: "Amplify", description: "Publish same-day Reels, aftermovies and captured leads.", chips: ["Aftermovie", "PR", "CRM"] },
      ],
      processLead: "Every cue planned.",
      processAccent: "Zero stress.",
      processSteps: [
        { index: "01", title: "Vision", description: "Define audience, scale, city, goals and key reveal moments." },
        { index: "02", title: "Design", description: "Present 3D stage renders, floor plans and itemized budgets." },
        { index: "03", title: "Build", description: "Coordinate fabrication, AV rigs, artists, catering and permits." },
        { index: "04", title: "Deliver", description: "Show-call live cues, press, VIPs and real-time capture teams.", highlight: true },
        { index: "05", title: "Wrap", description: "Hand over aftermovies, press coverage and event lead metrics." },
      ],
      faqs: [
        { question: "Do you handle events outside Delhi NCR?", answer: "Yes — we execute corporate events, launches, exhibitions and activations pan-India through vetted production and vendor partners." },
        { question: "How far in advance should we book?", answer: "Intimate launches can turn around in 3–4 weeks. Large conferences, custom exhibition pavilions and multi-city activations benefit from 6–10 weeks of lead time." },
        { question: "Do you manage venue sourcing and permissions?", answer: "Yes. We shortlist venues, negotiate packages and manage required municipal, police, fire and performance permissions end to end." },
        { question: "Can you integrate press and influencer coverage?", answer: "Absolutely — our in-house PR and Creator teams coordinate directly with production so every reveal is captured and amplified." },
        { question: "Do you provide 3D renders before fabrication starts?", answer: "Yes. You approve detailed 3D stage/booth visuals, lighting palettes and full floor layouts prior to buildout." },
      ],
    },
  },
];

export function getVerticalBySlug(slug: string): Vertical | undefined {
  return VERTICALS.find((vertical) => vertical.slug === slug);
}
