export type LegalSection = {
  id: string;
  index: string;
  title: string;
  contentHtml: string;
};

export type LegalDocument = {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  breadcrumb: string;
  lastUpdated: string;
  effectiveDate: string;
  summary: string;
  sections: LegalSection[];
};

export const PRIVACY_POLICY: LegalDocument = {
  eyebrow: "Legal · Privacy",
  titleLead: "Privacy",
  titleAccent: "policy.",
  breadcrumb: "Privacy Policy",
  lastUpdated: "December 27, 2026",
  effectiveDate: "December 27, 2026",
  summary:
    "ADMR Technologies Pvt. Ltd. respects your privacy. This policy explains what information we collect when you visit our website or engage our six marketing verticals, how we use it, and the choices you have.",
  sections: [
    {
      id: "information-we-collect",
      index: "01",
      title: "Information We Collect",
      contentHtml: `
        <p>When you browse <strong>admrtechnologies.com</strong>, submit a project enquiry, or communicate with our team, we may collect the following categories of information:</p>
        <ul>
          <li><strong>Contact Details:</strong> Name, work email address, phone number, company name, and designation provided through our contact forms or direct outreach.</li>
          <li><strong>Project Briefs &amp; Communications:</strong> Selected service verticals, campaign goals, budget ranges, attachments, and correspondence shared during discovery or active engagements.</li>
          <li><strong>Usage &amp; Technical Data:</strong> Device type, browser version, operating system, referring URLs, approximate location (city/region), and pages visited to help keep the site fast and reliable.</li>
          <li><strong>Marketing &amp; Cookie Signals:</strong> Preferences captured via cookies or similar analytics tools, where permitted by applicable law.</li>
        </ul>
      `,
    },
    {
      id: "how-we-use-information",
      index: "02",
      title: "How We Use Your Information",
      contentHtml: `
        <p>We process personal information solely for legitimate business purposes connected to delivering our services and improving this website:</p>
        <ul>
          <li>Responding to enquiries, preparing proposals, and scheduling discovery calls across Digital Marketing, Brand &amp; Creatives, Media Planning &amp; Buying, Public Relations, Celebrity &amp; Influencer, and Event Management.</li>
          <li>Managing client accounts, billing, contracts, vendor coordination, and post-campaign reporting.</li>
          <li>Monitoring website performance, diagnosing technical issues, and protecting against spam, fraud, or unauthorized access.</li>
          <li>Sending relevant company updates or service announcements when you have opted in or have an existing business relationship with us. You may opt out at any time.</li>
        </ul>
      `,
    },
    {
      id: "cookies-and-analytics",
      index: "03",
      title: "Cookies & Analytics",
      contentHtml: `
        <p>We use essential browser storage and lightweight analytics to maintain site functionality, remember session preferences (such as interface state), and understand how visitors navigate our pages.</p>
        <p>You can control or disable cookies through your browser settings at any time. Disabling essential cookies may affect certain interactive elements or form submissions on the site.</p>
      `,
    },
    {
      id: "how-we-share-information",
      index: "04",
      title: "How We Share Information",
      contentHtml: `
        <p>We <strong>do not sell or rent</strong> your personal information. We share data only when strictly necessary with:</p>
        <ul>
          <li><strong>Trusted Service Providers:</strong> Hosting, email delivery, CRM, analytics, and payment partners bound by confidentiality obligations.</li>
          <li><strong>Campaign Partners:</strong> Media houses, creators, production vendors, or platform partners strictly when required to execute an approved client brief.</li>
          <li><strong>Legal &amp; Regulatory Authorities:</strong> Where required to comply with applicable Indian laws, court orders, or lawful government requests.</li>
          <li><strong>Corporate Affiliates:</strong> Monarch India group entities operating under equivalent privacy safeguards where internal collaboration is needed.</li>
        </ul>
      `,
    },
    {
      id: "data-security-and-retention",
      index: "05",
      title: "Data Security & Retention",
      contentHtml: `
        <p>We apply reasonable administrative, technical, and organizational safeguards — including encrypted HTTPS transmission, role-based access controls, and vetted cloud infrastructure — to protect your data against accidental loss or unauthorized access.</p>
        <p>We retain personal information only as long as necessary to fulfill the purpose for which it was collected, maintain client records, resolve disputes, and meet statutory tax or corporate obligations under Indian law.</p>
      `,
    },
    {
      id: "your-rights-and-choices",
      index: "06",
      title: "Your Rights & Choices",
      contentHtml: `
        <p>Depending on your location and applicable laws (including India's Digital Personal Data Protection Act, 2023), you may have the right to:</p>
        <ul>
          <li>Request access to a summary of the personal data we hold about you.</li>
          <li>Ask us to correct inaccurate, incomplete, or outdated information.</li>
          <li>Withdraw consent or request erasure of personal data where we have no ongoing legal obligation to retain it.</li>
          <li>Opt out of promotional emails by clicking unsubscribe or writing to us directly.</li>
        </ul>
        <p>To exercise any of these rights, email <a href="mailto:support@admrtechnologies.com">support@admrtechnologies.com</a> and we will respond within a reasonable statutory timeframe.</p>
      `,
    },
    {
      id: "third-party-links",
      index: "07",
      title: "Third-Party Links",
      contentHtml: `
        <p>This website may link to external platforms including social channels, client websites, media publications, or partner tools. We are not responsible for the content or privacy practices of third-party websites and encourage you to review their respective policies before sharing personal data.</p>
      `,
    },
    {
      id: "policy-updates",
      index: "08",
      title: "Updates to This Policy",
      contentHtml: `
        <p>We may update this Privacy Policy from time to time to reflect changes in our services, technology, or legal obligations. Any revisions will be posted on this page with an updated <em>Last updated</em> date. Continued use of the website after updates take effect constitutes acknowledgement of the revised policy.</p>
      `,
    },
    {
      id: "contact-privacy",
      index: "09",
      title: "Contact & Grievance Redressal",
      contentHtml: `
        <p>If you have questions, concerns, or requests regarding this Privacy Policy or how ADMR Technologies Pvt. Ltd. (CIN: <code>U63111UW2026PTC259604</code>) handles personal data, please contact us:</p>
        <ul>
          <li><strong>Email:</strong> <a href="mailto:support@admrtechnologies.com">support@admrtechnologies.com</a></li>
          <li><strong>Phone:</strong> <a href="tel:+919998277782">+91 99982 77782</a></li>
          <li><strong>Corporate Office:</strong> Anthurium, Tower A, Floor 12A, Unit No. 04, Sector 73, Noida – 201307, Uttar Pradesh, India</li>
          <li><strong>Registered Office:</strong> H-3171, 30th Floor, Gaur Siddhartham, Siddharth Vihar, Ghaziabad – 201009, Uttar Pradesh, India</li>
        </ul>
      `,
    },
  ],
};

export const TERMS_OF_USE: LegalDocument = {
  eyebrow: "Legal · Terms",
  titleLead: "Terms of",
  titleAccent: "use.",
  breadcrumb: "Terms of Use",
  lastUpdated: "December 27, 2026",
  effectiveDate: "December 27, 2026",
  summary:
    "These Terms of Use govern your access to and use of the ADMR Technologies Pvt. Ltd. website and its content. By visiting this site, you agree to be bound by these terms.",
  sections: [
    {
      id: "acceptance-of-terms",
      index: "01",
      title: "Acceptance of Terms",
      contentHtml: `
        <p>Welcome to <strong>admrtechnologies.com</strong>, operated by <strong>ADMR Technologies Pvt. Ltd.</strong> (a unit of Monarch India, CIN: <code>U63111UW2026PTC259604</code>). By accessing, browsing, or using this website, you acknowledge that you have read, understood, and agree to comply with these Terms of Use and our <a href="/privacy-policy">Privacy Policy</a>.</p>
        <p>If you do not agree with any part of these terms, please discontinue use of the website.</p>
      `,
    },
    {
      id: "scope-of-information",
      index: "02",
      title: "Website Information vs. Client Agreements",
      contentHtml: `
        <p>All descriptions of our six service verticals, case references, metrics, and insights presented on this website are provided for general informational purposes only. They do not constitute a binding offer, guarantee of campaign outcomes, or professional advisory contract.</p>
        <p>Actual agency engagements — including deliverables, timelines, media budgets, payment terms, exclusivity, and performance metrics — are governed strictly by a separate executed <strong>Master Services Agreement (MSA)</strong>, <strong>Statement of Work (SOW)</strong>, or approved proposal.</p>
      `,
    },
    {
      id: "intellectual-property",
      index: "03",
      title: "Intellectual Property Rights",
      contentHtml: `
        <p>Unless otherwise stated, all content on this website — including the ADMR Technologies wordmark, visual identity, graphics, layouts, motion design, copy, photography, and underlying code — is owned by or licensed to ADMR Technologies Pvt. Ltd. and protected under applicable copyright, trademark, and intellectual property laws.</p>
        <ul>
          <li>You may view, download, or print pages solely for internal, non-commercial evaluation of our services.</li>
          <li>You may not copy, reproduce, republish, modify, scrape, redistribute, or use any site materials for commercial purposes without our prior written consent.</li>
          <li>Third-party client logos and trademarks remain the exclusive property of their respective owners.</li>
        </ul>
      `,
    },
    {
      id: "acceptable-use",
      index: "04",
      title: "Acceptable Use",
      contentHtml: `
        <p>When interacting with this website and our enquiry forms, you agree not to:</p>
        <ul>
          <li>Submit false, misleading, defamatory, unlawful, or spam content.</li>
          <li>Attempt to probe, scan, disrupt, overload, or bypass security or access controls of the website or its hosting infrastructure.</li>
          <li>Introduce viruses, malware, automated scraping scripts, or any harmful code.</li>
          <li>Impersonate any individual, organization, or ADMR Technologies representative.</li>
        </ul>
      `,
    },
    {
      id: "submissions-and-briefs",
      index: "05",
      title: "Enquiries & Submitted Materials",
      contentHtml: `
        <p>When you submit an enquiry or project brief through the website, you represent that you have the authority to share the provided information and that it does not infringe any third-party rights. While we handle all prospective briefs in good faith, submitting an unsolicited idea via a public web form does not create a confidential or fiduciary relationship unless a written NDA is executed.</p>
      `,
    },
    {
      id: "third-party-content",
      index: "06",
      title: "Third-Party Links & Services",
      contentHtml: `
        <p>Our website may include links to external sites, social platforms, embedded media, or partner services for your convenience. ADMR Technologies Pvt. Ltd. does not endorse, control, or assume responsibility for the accuracy, availability, or practices of any third-party resource.</p>
      `,
    },
    {
      id: "disclaimer-and-liability",
      index: "07",
      title: "Disclaimers & Limitation of Liability",
      contentHtml: `
        <p>This website is provided on an <em>"as is"</em> and <em>"as available"</em> basis without warranties of any kind, whether express or implied, including merchantability, fitness for a particular purpose, or uninterrupted availability.</p>
        <p>To the fullest extent permitted by applicable law, ADMR Technologies Pvt. Ltd., its directors, employees, and affiliates shall not be liable for any indirect, incidental, consequential, or punitive damages arising out of your access to, use of, or inability to use this website.</p>
      `,
    },
    {
      id: "governing-law",
      index: "08",
      title: "Governing Law & Jurisdiction",
      contentHtml: `
        <p>These Terms of Use shall be governed by and construed in accordance with the laws of <strong>India</strong>. Any dispute arising out of or relating to these terms or your use of this website shall be subject to the exclusive jurisdiction of the competent courts in <strong>Uttar Pradesh, India</strong>.</p>
      `,
    },
    {
      id: "changes-and-contact",
      index: "09",
      title: "Changes & Contact Information",
      contentHtml: `
        <p>We reserve the right to update or modify these Terms of Use at any time without prior notice. Changes take effect immediately upon posting on this page with a revised <em>Last updated</em> date.</p>
        <ul>
          <li><strong>Email:</strong> <a href="mailto:support@admrtechnologies.com">support@admrtechnologies.com</a></li>
          <li><strong>Phone:</strong> <a href="tel:+919998277782">+91 99982 77782</a></li>
          <li><strong>Corporate Office:</strong> Anthurium, Tower A, Floor 12A, Unit No. 04, Sector 73, Noida – 201307, Uttar Pradesh, India</li>
          <li><strong>Registered Office:</strong> H-3171, 30th Floor, Gaur Siddhartham, Siddharth Vihar, Ghaziabad – 201009, Uttar Pradesh, India</li>
        </ul>
      `,
    },
  ],
};
