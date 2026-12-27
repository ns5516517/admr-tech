export type BlogPost = {
  slug: string;
  issue: string;
  title: string;
  titleAccent?: string;
  excerpt: string;
  category: string;
  tags: string[];
  dateLabel: string;
  day: string;
  monthYear: string;
  readTime: string;
  image: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  featured?: boolean;
  contentHtml: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "full-funnel-performance-2026",
    issue: "01",
    title: "Building Full-Funnel Campaigns That Actually",
    titleAccent: "compound.",
    excerpt:
      "Why stitching search intent, paid social storytelling, and offline recall into one measurement loop outperforms siloed channel optimization every quarter.",
    category: "Digital Marketing",
    tags: ["Performance", "Attribution", "Growth"],
    dateLabel: "December 18, 2026",
    day: "18",
    monthYear: "Dec, 26",
    readTime: "6 min read",
    image: "/images/ecosystem-digital.jpg",
    author: {
      name: "Aarav Mehta",
      role: "Performance Lead",
      avatar: "/images/team-1.jpg",
    },
    featured: true,
    contentHtml: `
      <figure>
        <img src="/images/ecosystem-digital.jpg" alt="Full-funnel digital marketing campaign analytics" />
        <figcaption>Unified attribution connects awareness spend directly to qualified pipeline.</figcaption>
      </figure>
      <p>Most marketing budgets leak in the seams between teams. Search agencies optimize for last-click volume, social teams chase thumb-stop rate, and brand media sits in a separate spreadsheet altogether.</p>
      <h3>01. Start With One Revenue Spine</h3>
      <p>Before adjusting bids or launching fresh creatives, connect CRM outcomes back to every upstream touchpoint. When media buyers and strategists look at the same qualified pipeline curve, channel turf wars disappear.</p>
      <h3>02. Pair Creative Velocity With Intent</h3>
      <p>High-intent keywords capture existing demand, but distinctive short-form video and display storytelling create tomorrow's searchers. Treat creative testing as a weekly operating rhythm rather than a quarterly refresh.</p>
      <figure>
        <img src="/images/process-1.jpg" alt="Strategy team reviewing campaign insights" />
        <figcaption>Weekly creative and channel reviews keep acquisition efficiency compounding.</figcaption>
      </figure>
      <ul>
        <li><strong>Top of Funnel:</strong> High-attention video, OTT, and creator hooks built for recall.</li>
        <li><strong>Mid Funnel:</strong> Social proof, case narratives, and sequenced retargeting windows.</li>
        <li><strong>Bottom of Funnel:</strong> Dedicated landing flows aligned verbatim with ad messaging.</li>
      </ul>
      <blockquote>When brand awareness and performance share one feedback loop, acquisition cost trends down as scale climbs.</blockquote>
    `,
  },
  {
    slug: "brand-systems-that-scale",
    issue: "02",
    title: "Why Cohesive Brand Systems Cut Media Waste",
    excerpt:
      "Recognizable visual grammar and sharp verbal positioning turn every rupee spent on outdoor, print, and social into cumulative brand memory.",
    category: "Brand & Creatives",
    tags: ["Identity", "Positioning", "Design"],
    dateLabel: "December 10, 2026",
    day: "10",
    monthYear: "Dec, 26",
    readTime: "5 min read",
    image: "/images/who-we-are-pdf.jpg",
    author: {
      name: "Neha Kapoor",
      role: "Creative Director",
      avatar: "/images/team-2.jpg",
    },
    contentHtml: `
      <figure>
        <img src="/images/who-we-are-pdf.jpg" alt="Cohesive brand strategy and creative design studio" />
        <figcaption>Consistent visual anchors reduce the media frequency required for brand recall.</figcaption>
      </figure>
      <p>Audiences rarely read logos closely in crowded feeds or highway traffic. What registers instantly is rhythm: color contrast, typographic posture, and a consistent point of view.</p>
      <h3>01. Consistency Beats Novelty</h3>
      <p>Brands often reinvent their look every festive season out of internal boredom — right as customers are finally beginning to recognize them. Refresh the story while protecting your core visual anchors.</p>
      <h3>02. Design Modular Launch Kits</h3>
      <p>Build flexible layout grids that adapt seamlessly from a 40-foot hoarding to a 9:16 Reel frame without diluting legibility or craft.</p>
    `,
  },
  {
    slug: "ooh-digital-synchronization",
    issue: "03",
    title: "Synchronizing Outdoor Hoardings With Mobile Retargeting",
    excerpt:
      "Combining prime metro and highway inventory with geofenced digital follow-ups bridges mass credibility and direct digital action.",
    category: "Media Planning",
    tags: ["OOH", "Geofencing", "Media Mix"],
    dateLabel: "November 29, 2026",
    day: "29",
    monthYear: "Nov, 26",
    readTime: "4 min read",
    image: "/images/ecosystem-media-pdf.jpg",
    author: {
      name: "Rohan Verma",
      role: "Media Strategy Head",
      avatar: "/images/team-3.jpg",
    },
    contentHtml: `
      <figure>
        <img src="/images/ecosystem-media-pdf.jpg" alt="Integrated outdoor and digital media planning" />
        <figcaption>High-visibility corridors paired with geofenced digital follow-ups.</figcaption>
      </figure>
      <p>Traditional outdoor advertising still commands unmatched physical stature — especially in real estate, retail, and automotive launches. Paired with digital triggers, it becomes surprisingly measurable.</p>
      <h3>01. Map Commute Corridors First</h3>
      <p>Use movement data to concentrate hoardings, transit wraps, and cinema bursts around the exact micro-markets where your buyers live and work.</p>
      <h3>02. Close the Loop on Mobile</h3>
      <p>Geofenced display and search lift monitoring turn passive impressions into quantifiable web visits, store walk-ins, and showroom bookings.</p>
    `,
  },
  {
    slug: "executive-pr-in-fast-news-cycles",
    issue: "04",
    title: "Earning Durable Press Coverage in Fast News Cycles",
    excerpt:
      "How data-backed angles, founder perspective, and disciplined media relationships stand out inside overloaded newsrooms.",
    category: "Public Relations",
    tags: ["Corporate PR", "Editorial", "Reputation"],
    dateLabel: "November 14, 2026",
    day: "14",
    monthYear: "Nov, 26",
    readTime: "5 min read",
    image: "/images/action-pr.jpg",
    author: {
      name: "Simran Bhatia",
      role: "PR & Comms Lead",
      avatar: "/images/team-4.jpg",
    },
    contentHtml: `
      <figure>
        <img src="/images/action-pr.jpg" alt="Press coverage and corporate communications" />
        <figcaption>Editorial authority compounds when narratives are grounded in real industry data.</figcaption>
      </figure>
      <p>Press releases packed with adjectives go straight to archive. Journalists look for evidence, tension, timely market shifts, and clear human voices willing to state a point of view.</p>
      <h3>01. Lead With Original Signals</h3>
      <p>Proprietary survey findings, category benchmarks, and grounded operational lessons consistently earn deeper feature placements than routine product announcements.</p>
      <h3>02. Protect Trust Long Before a Crisis</h3>
      <p>Reputation isn't built during an escalation. Clear stakeholder communication and steady editorial visibility keep your brand resilient when scrutiny hits.</p>
    `,
  },
  {
    slug: "creator-partnerships-that-convert",
    issue: "05",
    title: "Moving Creator Campaigns Beyond Vanity Views",
    excerpt:
      "Structuring authentic micro, macro, and celebrity collaborations with usage rights, whitelisting, and real conversion tracking.",
    category: "Influencer",
    tags: ["Creators", "UGC", "Video"],
    dateLabel: "October 30, 2026",
    day: "30",
    monthYear: "Oct, 26",
    readTime: "4 min read",
    image: "/images/ecosystem-celebrity-pdf.jpg",
    author: {
      name: "Neha Kapoor",
      role: "Creative Director",
      avatar: "/images/team-2.jpg",
    },
    contentHtml: `
      <figure>
        <img src="/images/ecosystem-celebrity-pdf.jpg" alt="Creator and celebrity endorsement production" />
        <figcaption>Credible creator partnerships balance brand clarity with authentic community voice.</figcaption>
      </figure>
      <p>Follower count tells you almost nothing about purchase intent. The highest-performing influencer programs combine credible niche creators with disciplined creative freedom and paid amplification.</p>
      <h3>01. Brief the Outcome, Not the Script</h3>
      <p>Audiences spot rigid ad reads instantly. Share clear product truths and guardrails, then let creators frame the story in the voice their community already trusts.</p>
      <h3>02. Extend Life With Whitelisting</h3>
      <p>Secure usage rights upfront so your top organic Reels and Shorts can scale smoothly inside performance acquisition campaigns.</p>
    `,
  },
  {
    slug: "live-events-content-engines",
    issue: "06",
    title: "Designing Live Events That Double as Content Engines",
    excerpt:
      "Every product launch, summit, and exhibition can fuel months of high-trust PR, social clips, and pipeline if engineered with cameras in mind.",
    category: "Events",
    tags: ["Launches", "Experiential", "Growth"],
    dateLabel: "October 12, 2026",
    day: "12",
    monthYear: "Oct, 26",
    readTime: "5 min read",
    image: "/images/action-event.jpg",
    author: {
      name: "Rohan Verma",
      role: "Media Strategy Head",
      avatar: "/images/team-3.jpg",
    },
    contentHtml: `
      <figure>
        <img src="/images/action-event.jpg" alt="Flagship live brand launch event" />
        <figcaption>Intentional stage lighting and spatial design turn live events into months of campaign content.</figcaption>
      </figure>
      <p>A live event shouldn't vanish when the stage lights power down. With deliberate lighting, spatial framing, and on-site capture crews, one flagship evening produces a full quarter of campaign assets.</p>
      <h3>01. Engineer Shareable Moments</h3>
      <p>Clean typography, thoughtful sightlines, and interactive installations naturally invite attendees, press, and creators to document and share your brand story.</p>
      <h3>02. Measure Dwell &amp; Downstream Pipeline</h3>
      <p>Pair hospitality with frictionless QR check-ins and post-event follow-ups so experiential impact shows up clearly in revenue attribution.</p>
    `,
  },
  {
    slug: "creative-testing-sprints",
    issue: "07",
    title: "How Weekly Creative Sprints Lower Acquisition Cost",
    excerpt:
      "Structured hook, visual, and landing-page iteration keeps paid social campaigns fresh before ad fatigue erodes ROAS.",
    category: "Digital Marketing",
    tags: ["Performance", "Video", "Growth"],
    dateLabel: "October 03, 2026",
    day: "03",
    monthYear: "Oct, 26",
    readTime: "4 min read",
    image: "/images/process-2.jpg",
    author: {
      name: "Aarav Mehta",
      role: "Performance Lead",
      avatar: "/images/team-1.jpg",
    },
    contentHtml: `
      <figure>
        <img src="/images/process-2.jpg" alt="Creative testing workshop" />
        <figcaption>Testing hooks weekly beats rebuilding entire campaigns every quarter.</figcaption>
      </figure>
      <p>Ad fatigue hits silently. Before CPM spikes become painful, disciplined teams rotate opening hooks, aspect ratios, and proof points every seven days.</p>
      <h3>01. Isolate One Variable at a Time</h3>
      <p>Test headline framing separately from imagery so winning signals actually transfer across future launches.</p>
    `,
  },
  {
    slug: "real-estate-launch-playbooks",
    issue: "08",
    title: "Orchestrating High-Intent Real Estate Launches",
    excerpt:
      "Synchronizing outdoor corridors, digital lead scoring, and VIP previews to compress booking timelines in competitive NCR micro-markets.",
    category: "Media Planning",
    tags: ["OOH", "Media Mix", "Growth"],
    dateLabel: "September 24, 2026",
    day: "24",
    monthYear: "Sep, 26",
    readTime: "6 min read",
    image: "/images/sector-real-estate.jpg",
    author: {
      name: "Rohan Verma",
      role: "Media Strategy Head",
      avatar: "/images/team-3.jpg",
    },
    contentHtml: `
      <figure>
        <img src="/images/sector-real-estate.jpg" alt="Real estate launch campaign" />
        <figcaption>Prime transit visibility paired with rapid CRM follow-up converts walk-ins faster.</figcaption>
      </figure>
      <p>Property buyers research digitally for weeks before stepping into an experience centre. Unifying outdoor prestige with instant digital retargeting keeps your project top-of-mind.</p>
    `,
  },
  {
    slug: "visual-identity-refresh-guide",
    issue: "09",
    title: "When to Refresh a Brand Identity — And When Not To",
    excerpt:
      "Auditing recall equity before touching logos, palettes, or typography so modernization builds on trust instead of erasing it.",
    category: "Brand & Creatives",
    tags: ["Identity", "Design", "Positioning"],
    dateLabel: "September 15, 2026",
    day: "15",
    monthYear: "Sep, 26",
    readTime: "5 min read",
    image: "/images/process-3.jpg",
    author: {
      name: "Neha Kapoor",
      role: "Creative Director",
      avatar: "/images/team-2.jpg",
    },
    contentHtml: `
      <figure>
        <img src="/images/process-3.jpg" alt="Brand identity system design" />
        <figcaption>Protect recognizable equity while sharpening typography and layout rhythm.</figcaption>
      </figure>
      <p>A refresh should clarify what already makes your business memorable — not chase whatever template trend dominates design feeds this year.</p>
    `,
  },
  {
    slug: "crisis-communications-readiness",
    issue: "10",
    title: "Building a Calm Crisis Communications Playbook",
    excerpt:
      "Prepared response tiers, spokesperson alignment, and real-time sentiment tracking keep fast escalations from defining your brand.",
    category: "Public Relations",
    tags: ["Corporate PR", "Reputation", "Editorial"],
    dateLabel: "September 06, 2026",
    day: "06",
    monthYear: "Sep, 26",
    readTime: "5 min read",
    image: "/images/contact-window.jpg",
    author: {
      name: "Simran Bhatia",
      role: "PR & Comms Lead",
      avatar: "/images/team-4.jpg",
    },
    contentHtml: `
      <figure>
        <img src="/images/contact-window.jpg" alt="Strategic communications team meeting" />
        <figcaption>Speed with clarity beats defensive silence in every public escalation.</figcaption>
      </figure>
      <p>The best crisis communications happen months before an issue arises — establishing approval ladders, factual holding lines, and trusted journalist contacts.</p>
    `,
  },
  {
    slug: "automotive-experiential-launches",
    issue: "11",
    title: "Turning Automotive Test Drives Into Brand Advocacy",
    excerpt:
      "How curated driving routes, creator ride-alongs, and crisp video capture multiply showroom excitement across regions.",
    category: "Events",
    tags: ["Experiential", "Video", "Launches"],
    dateLabel: "August 28, 2026",
    day: "28",
    monthYear: "Aug, 26",
    readTime: "4 min read",
    image: "/images/sector-automobile.jpg",
    author: {
      name: "Rohan Verma",
      role: "Media Strategy Head",
      avatar: "/images/team-3.jpg",
    },
    contentHtml: `
      <figure>
        <img src="/images/sector-automobile.jpg" alt="Automotive brand launch showcase" />
        <figcaption>Hands-on driving experiences generate genuine reviews and social momentum.</figcaption>
      </figure>
      <p>When prospects physically experience craftsmanship, skepticism drops. Capture authentic first impressions on site to extend the event's reach nationally.</p>
    `,
  },
  {
    slug: "short-form-video-ugc-frameworks",
    issue: "12",
    title: "Structuring UGC Scripts That Don't Sound Like Ads",
    excerpt:
      "Simple problem-proof-payoff beats tailored for Reels and Shorts that consistently outperform polished studio spots in paid feeds.",
    category: "Influencer",
    tags: ["UGC", "Creators", "Video"],
    dateLabel: "August 19, 2026",
    day: "19",
    monthYear: "Aug, 26",
    readTime: "4 min read",
    image: "/images/hero-creator-pdf.jpg",
    author: {
      name: "Neha Kapoor",
      role: "Creative Director",
      avatar: "/images/team-2.jpg",
    },
    contentHtml: `
      <figure>
        <img src="/images/hero-creator-pdf.jpg" alt="Creator filming short-form video" />
        <figcaption>Natural pacing and relatable hooks win the first two seconds of attention.</figcaption>
      </figure>
      <p>Great creator briefs focus on honest product tension and lived moments instead of rigid teleprompter reads.</p>
    `,
  },
  {
    slug: "ott-connected-tv-media-buying",
    issue: "13",
    title: "Where Connected TV Fits in a Modern Media Plan",
    excerpt:
      "Blending big-screen living room attention with household-level targeting and frequency caps that linear television can't match.",
    category: "Media Planning",
    tags: ["Media Mix", "Attribution", "Growth"],
    dateLabel: "August 10, 2026",
    day: "10",
    monthYear: "Aug, 26",
    readTime: "5 min read",
    image: "/images/media-360.jpg",
    author: {
      name: "Rohan Verma",
      role: "Media Strategy Head",
      avatar: "/images/team-3.jpg",
    },
    contentHtml: `
      <figure>
        <img src="/images/media-360.jpg" alt="360 degree media planning overview" />
        <figcaption>Connected TV bridges cinematic storytelling with digital accountability.</figcaption>
      </figure>
      <p>As cord-cutting accelerates across urban households, OTT and CTV inventory let brands pair high-impact storytelling with controlled frequency.</p>
    `,
  },
  {
    slug: "hospitality-brand-storytelling",
    issue: "14",
    title: "Story-Led Marketing for Hospitality & Lifestyle Brands",
    excerpt:
      "Selling atmosphere, craft, and anticipation through cohesive editorial photography, PR features, and curated creator stays.",
    category: "Brand & Creatives",
    tags: ["Positioning", "Creators", "Editorial"],
    dateLabel: "August 01, 2026",
    day: "01",
    monthYear: "Aug, 26",
    readTime: "5 min read",
    image: "/images/sector-hospitality.jpg",
    author: {
      name: "Simran Bhatia",
      role: "PR & Comms Lead",
      avatar: "/images/team-4.jpg",
    },
    contentHtml: `
      <figure>
        <img src="/images/sector-hospitality.jpg" alt="Hospitality brand experience" />
        <figcaption>Mood, light, and tactile details drive desire long before a room is booked.</figcaption>
      </figure>
      <p>Guests choose experiences they can already picture themselves inside. Align press narratives, creator stays, and direct booking landing pages around one cohesive mood.</p>
    `,
  },
  {
    slug: "b2b-linkedin-demand-generation",
    issue: "15",
    title: "Turning LinkedIn Into a Predictable B2B Pipeline Engine",
    excerpt:
      "Combining executive thought leadership, account-based targeting, and crisp proof assets to earn qualified conversations.",
    category: "Digital Marketing",
    tags: ["Performance", "Attribution", "Positioning"],
    dateLabel: "July 21, 2026",
    day: "21",
    monthYear: "Jul, 26",
    readTime: "5 min read",
    image: "/images/process-4.jpg",
    author: {
      name: "Aarav Mehta",
      role: "Performance Lead",
      avatar: "/images/team-1.jpg",
    },
    contentHtml: `
      <figure>
        <img src="/images/process-4.jpg" alt="B2B campaign analytics dashboard" />
        <figcaption>Consistent founder commentary warms target accounts before outbound ever arrives.</figcaption>
      </figure>
      <p>Modern B2B buyers complete most of their evaluation silently. Steady insights and targeted ABM retargeting earn trust before a demo form is filled.</p>
    `,
  },
];

export const BLOG_CATEGORIES = [
  "All",
  ...Array.from(new Set(BLOG_POSTS.map((post) => post.category))),
];

export const BLOG_TAGS = Array.from(
  new Set(BLOG_POSTS.flatMap((post) => post.tags))
);

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
