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
      <p>We design and manage measurable digital ecosystems built around pipeline, revenue, and brand recall. Every campaign blends sharp audience segmentation, channel-native creative, and disciplined bidding across paid search, social, programmatic, and OTT.</p>
      <h3>01. Precision Audience Architecture</h3>
      <p>Before spending a single rupee, we map intent signals, CRM cohorts, and lookalike audiences so budgets reach decision-makers ready to engage instead of inflating empty impressions.</p>
      <h3>02. Performance &amp; Lead Generation</h3>
      <p>High-converting landing flows, structured conversion tracking, and relentless A/B creative testing turn clicks into qualified leads across Google Ads, Meta, LinkedIn, and YouTube.</p>
      <h3>03. Data-Driven Strategy</h3>
      <p>Live attribution dashboards connect every touchpoint back to cost per qualified lead, return on ad spend, and cohort velocity so optimization decisions stay grounded in real outcomes.</p>
      <ul>
        <li><strong>Search &amp; Shopping:</strong> Intent capture across high-value commercial queries.</li>
        <li><strong>Paid Social &amp; Video:</strong> Story-led acquisition and full-funnel retargeting on Meta, YouTube, and LinkedIn.</li>
        <li><strong>Programmatic &amp; OTT:</strong> Geofenced reach and high-impact awareness at scale.</li>
      </ul>
      <h3>04. Strong Collaboration</h3>
      <p>Weekly sprint reviews keep your sales, product, and leadership teams aligned with media performance, upcoming creative refreshes, and revenue forecasts.</p>
      <blockquote>Great performance marketing pairs disciplined experimentation with creative that earns attention before it asks for action.</blockquote>
    `,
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
      <p>A strong brand compounds the return on every marketing rupee. We translate business ambition into distinctive positioning, coherent visual systems, and campaign ideas people remember long after the scroll stops.</p>
      <h3>01. Category Positioning &amp; Voice</h3>
      <p>We audit competitors, interview stakeholders, and define a clear verbal and strategic territory that sets your brand apart without chasing short-lived trends.</p>
      <h3>02. Visual Identity Systems</h3>
      <p>From typography and color architecture to modular social and print templates, every asset is built to stay consistent across digital screens, packaging, and live spaces.</p>
      <h3>03. Data-Driven Strategy</h3>
      <p>Creative intuition gets sharper when informed by message testing, recall studies, and channel performance insights from real audiences.</p>
      <ul>
        <li><strong>Brand Guidelines:</strong> Practical design and tone documentation built for growing teams.</li>
        <li><strong>Campaign Films &amp; Shoots:</strong> End-to-end scripting, art direction, and post-production.</li>
        <li><strong>Launch Toolkits:</strong> Cohesive asset suites spanning web, outdoor, and social formats.</li>
      </ul>
      <h3>04. Strong Collaboration</h3>
      <p>Our strategists, writers, and art directors work directly with your internal stakeholders from initial brief through final production sign-off.</p>
    `,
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
      <p>Whether launching nationwide or owning a key regional corridor, we plan and buy media across traditional and digital environments as one unified plan — eliminating overlap while maximizing frequency where it counts.</p>
      <h3>01. Channel Mix Modeling</h3>
      <p>We balance high-impact mass formats like television, print, and outdoor with nimble digital layers to hit optimal reach at the lowest effective cost.</p>
      <h3>02. Direct Publisher Partnerships</h3>
      <p>Long-standing relationships across broadcast networks, leading dailies, radio stations, cinema chains, and OOH vendors unlock prime inventory and stronger rates.</p>
      <h3>03. Data-Driven Strategy</h3>
      <p>Market-level penetration data, transit flow patterns, and seasonal consumption trends shape flighting schedules before any insertion order is locked.</p>
      <ul>
        <li><strong>Broadcast &amp; Print:</strong> National and regional TV, newspapers, and specialty publications.</li>
        <li><strong>OOH &amp; Transit:</strong> Strategic hoardings, metro branding, airport media, and retail touchpoints.</li>
        <li><strong>Cinema &amp; Radio:</strong> High-attention local bursts synchronized with campaign peaks.</li>
      </ul>
      <h3>04. Strong Collaboration</h3>
      <p>Transparent billing, verified proof-of-execution reports, and post-buy audits ensure full accountability at every stage of the media cycle.</p>
    `,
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
      <p>Trust is built through consistent storytelling and credible third-party voices. Our PR practice shapes executive narratives, secures meaningful editorial coverage, and safeguards brand reputation during critical moments.</p>
      <h3>01. Narrative &amp; Editorial Strategy</h3>
      <p>We uncover newsworthy angles grounded in industry data, product milestones, and founder perspective so journalists want to cover your story.</p>
      <h3>02. Media Relations &amp; Placement</h3>
      <p>Targeted outreach across national business dailies, trade publications, broadcast outlets, and digital newsrooms keeps your brand visible in the conversations that matter.</p>
      <h3>03. Data-Driven Strategy</h3>
      <p>Sentiment tracking, share-of-voice benchmarks, and online reputation monitoring turn communications from reactive outreach into measurable authority building.</p>
      <ul>
        <li><strong>Corporate &amp; Financial PR:</strong> Funding news, leadership profiles, and strategic announcements.</li>
        <li><strong>Thought Leadership:</strong> Authored columns, panel opportunities, and podcast placements.</li>
        <li><strong>Crisis Preparedness:</strong> Rapid-response playbooks and stakeholder communications protocols.</li>
      </ul>
      <h3>04. Strong Collaboration</h3>
      <p>Direct access to senior comms advisors ensures rapid approvals, aligned messaging, and timely media readiness whenever opportunities or risks arise.</p>
    `,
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
      <p>People trust people before logos. We connect brands with vetted creators, niche experts, and mainstream celebrities — structuring partnerships that feel natural to audiences and drive measurable lift.</p>
      <h3>01. Talent Discovery &amp; Vetting</h3>
      <p>Beyond follower counts, we evaluate audience authenticity, engagement quality, regional affinity, and brand safety before recommending any shortlist.</p>
      <h3>02. Campaign Scripting &amp; Production</h3>
      <p>From short-form Reels and Shorts to flagship celebrity endorsements, we balance creative freedom with tight brand messaging and clear calls to action.</p>
      <h3>03. Data-Driven Strategy</h3>
      <p>Trackable links, promo codes, view-through metrics, and brand-lift surveys reveal which creator tiers and content formats actually convert.</p>
      <ul>
        <li><strong>Celebrity Endorsements:</strong> Contract negotiation, usage rights, and integrated launch rollouts.</li>
        <li><strong>Creator Networks:</strong> Always-on micro, macro, and regional influencer cohorts.</li>
        <li><strong>UGC &amp; Whitelisting:</strong> Repurposing top-performing creator content into paid acquisition winners.</li>
      </ul>
      <h3>04. Strong Collaboration</h3>
      <p>End-to-end talent coordination, approvals, deliverables tracking, and usage compliance keep complex multi-creator launches running on schedule.</p>
    `,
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
      <p>Live experiences turn abstract brand promises into moments audiences can touch, share, and remember. We oversee every detail from spatial concept and stage engineering to on-ground production and post-event amplification.</p>
      <h3>01. Concept &amp; Spatial Design</h3>
      <p>Every layout, lighting cue, interactive booth, and stage backdrop is designed to reflect your brand identity and encourage organic photo and social moments.</p>
      <h3>02. Production &amp; Show Calling</h3>
      <p>Seasoned technical directors, vendor networks, and site supervisors handle audio-visual execution, hospitality, permissions, and minute-by-minute run sheets seamlessly.</p>
      <h3>03. Data-Driven Strategy</h3>
      <p>QR check-ins, booth dwell tracking, lead capture integration, and social reach analytics quantify every event's return well beyond applause on show day.</p>
      <ul>
        <li><strong>Product Launches:</strong> High-impact reveals engineered for press, partners, and customers.</li>
        <li><strong>Conferences &amp; Summits:</strong> Multi-track staging, speaker management, and delegate experience.</li>
        <li><strong>Brand Activations &amp; Exhibitions:</strong> Custom fabrication across malls, campuses, and trade expos.</li>
      </ul>
      <h3>04. Strong Collaboration</h3>
      <p>One dedicated production desk coordinates seamlessly with your marketing, PR, and leadership teams so show day runs smoothly under zero last-minute stress.</p>
    `,
  },
];

export function getVerticalBySlug(slug: string): Vertical | undefined {
  return VERTICALS.find((vertical) => vertical.slug === slug);
}
