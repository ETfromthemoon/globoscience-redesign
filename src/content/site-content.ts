export type ContentSection = {
  index: string;
  eyebrow: string;
  title: string;
  paragraphs?: string[];
  items?: { title: string; text: string; href?: string }[];
};

export type SitePage = {
  slug: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  statement: string;
  summary: string;
  sourcePages: string[];
  sections: ContentSection[];
};

export const metrics = [
  { value: "4,000+", label: "Health Authority Meetings" },
  { value: "2,000+", label: "Therapeutic Programs" },
  { value: "100+", label: "Countries" },
];

export const expertiseAreas = [
  "Cell Therapy",
  "Gene Therapy",
  "Rare Diseases",
  "Immunotherapy",
  "Advanced Tissue Products",
  "Drugs",
  "Biologics",
  "Devices",
  "Combination Products",
];

export const reasons = [
  { title: "We Solve Problems", text: "We help clients overcome challenges and create regulatory strategies and pathways that result in first-cycle approvals.", href: "https://vimeo.com/user191312162/rapidresults" },
  { title: "We Help You Avoid Pitfalls", text: "We translate discoveries from the research bench and shepherd them through development challenges until they reach the patient at the bedside.", href: "https://vimeo.com/user191312162/ifsuccessisyourdestination" },
  { title: "We Are Transformative", text: "We transform nonclinical and clinical results into optimized or new pathways, supporting faster reviews and earlier patient access.", href: "https://vimeo.com/user191312162/nomatterthestageofyourdevelopment" },
  { title: "You Gain Critical Insights", text: "We deliver critical insight into regulators' thinking at every step of the product development cycle and have optimized hundreds of programs.", href: "https://vimeo.com/user191312162/winyourtherapeuticarea" },
  { title: "Unmatched Strategic Expertise", text: "Our regulatory experts bring global experience across regions, development types, pathways and routes of administration.", href: "https://vimeo.com/user191312162/fromresearchtopatientbedside" },
  { title: "We Deliver Wins for Clients", text: "From rescuing programs with devastating results to shortening review and development time, our work saves time and money—and supports years of patient quality of life.", href: "https://vimeo.com/user191312162/areyoutheone" },
  { title: "Breakthrough Regulatory Strategies", text: "Transforming nonclinical and clinical data into new regulatory pathways from concept to commercialization is our major differentiator.", href: "https://vimeo.com/user191312162/architectsofinnovativeregulatorypathwayss" },
  { title: "Accomplishments Drive Us", text: "Collaboration at the forefront of clinical science drives us to transform available data into paths forward.", href: "https://vimeo.com/user191312162/fromsciencetosalesfaster" },
  { title: "A Unique Perspective", text: "Prescribers, former sponsors and former reviewers from across the world position us to accelerate the path to approval.", href: "https://vimeo.com/user191312162/wegetit" },
  { title: "We Help Fuel Your Growth", text: "We have helped startups launch first products, supported global brands across the lifecycle and advanced clinical-to-commercial pipelines.", href: "https://vimeo.com/user191312162/fuelyourgrowth" },
];

export const sitePages: SitePage[] = [
  {
    slug: "about",
    navLabel: "About",
    eyebrow: "Who we are",
    title: "Architects of pathways without precedent.",
    statement: "A collective of regulatory thinkers who have been there, done that, and know where decisive evidence lives.",
    summary: "GloboScience is the strategic regulatory problem solver and product development consulting partner of choice.",
    sourcePages: ["/who/", "/why/", "/"],
    sections: [
      { index: "01", eyebrow: "Collective intelligence", title: "The best and brightest, assembled around the problem.", paragraphs: ["We are a collective of thought leaders who have been there and done that. We find the ‘it’ that supports an innovative regulatory pathway. Direct access to key opinion leaders, regulators and executives enables us to deliver successful outcomes. We are passionate about rare diseases and curious about novel science.", "Rapidly evolving medical product regulations and regulatory conservatism create a complex environment for developing and commercializing new therapeutics and treatment modalities. We have helped startups launch first approved products and supported globally recognized brands throughout the product lifecycle."] },
      { index: "02", eyebrow: "How we work", title: "Unconventional, collaborative and built to move.", paragraphs: ["Our experienced global team works wherever the problem requires—from home offices and co-working spaces to farms, rainforests, beaches, trains, planes and mountains. We support the ongoing health and wellness of our employees and their families while working together to provide breakthrough solutions to regulatory challenges."] },
      { index: "03", eyebrow: "Why it matters", title: "Regulatory science as a weapon against disease.", paragraphs: ["We believe regulatory science and medical product development can fight disease and improve health outcomes. The balance between innovation, regulation and stakeholders in medical product approvals is delicate.", "From rescuing programs after devastating clinical trial results or unfavorable health authority outcomes to optimizing development and shortening review timelines, we save clients time and money—which translates into years of patient quality of life."] },
    ],
  },
  {
    slug: "services",
    navLabel: "Services",
    eyebrow: "What we do",
    title: "Create the pathway. Accelerate the approval.",
    statement: "We transform innovative discoveries into differentiated therapeutics that reach prescribers and patients sooner.",
    summary: "Strategic regulatory problem solving and product development consulting from proof of concept to commercialization.",
    sourcePages: ["/what/", "/"],
    sections: [
      { index: "01", eyebrow: "Program strategy", title: "From proof of concept to an approved label.", paragraphs: ["We help pharmaceutical, biotechnology and medical product companies pursue timely, comprehensive first-cycle regulatory approvals. Programs are optimized through clinical development, regulatory filing and review, approved labeling and placement in the marketplace."] },
      { index: "02", eyebrow: "Pathway creation", title: "No precedent is where our work begins.", paragraphs: ["Our mix of prescribers, former sponsors and reviewers from regions around the world—together with international success guiding and rescuing development programs—positions us to accelerate the path to approval.", "Partner with us to explore new ways to advance development, create a new regulatory pathway or establish an accelerated pathway."] },
      { index: "03", eyebrow: "Lifecycle", title: "Concept to commercialization, treated as one system.", items: [
        { title: "Scientific translation", text: "Distill nonclinical and clinical research into evidence a regulator can understand and act on." },
        { title: "Health authority strategy", text: "Prepare decisions and interactions with the benefit-risk picture in full view." },
        { title: "Program optimization", text: "Align development, submission, review, labeling and commercial readiness." },
      ] },
    ],
  },
  {
    slug: "expertise",
    navLabel: "Expertise",
    eyebrow: "Fields of intelligence",
    title: "Expertise from laboratory to label.",
    statement: "Across therapeutic areas, technologies, routes of administration, dosage forms and company stages.",
    summary: "Our expertise and influence extend globally across nine core medical-product domains.",
    sourcePages: ["/", "/who/", "/what/", "/when/", "/where/", "/why/", "/how/"],
    sections: [
      { index: "01", eyebrow: "Modalities", title: "Advanced science demands integrated regulatory judgment.", items: expertiseAreas.map((title) => ({ title, text: "Strategic development and regulatory pathway expertise across the full product lifecycle." })) },
      { index: "02", eyebrow: "Range", title: "Every technology. Every route. Every dosage form.", paragraphs: ["We have worked in all therapeutic areas, with all technologies, in all routes of administration, with all dosage forms, and with company types and sizes ranging from startups to globally recognized brands."] },
    ],
  },
  {
    slug: "approach",
    navLabel: "Approach",
    eyebrow: "When and how",
    title: "Engage where the decision changes everything.",
    statement: "Regulatory strategy, problem solving and pathway creation are what we do.",
    summary: "We enter at critical inflection points, create clarity and momentum, and exit when the path forward is established.",
    sourcePages: ["/when/", "/how/"],
    sections: [
      { index: "01", eyebrow: "The inflection point", title: "When a program needs more than additional hands.", paragraphs: ["We collaborate with clients at the forefront of medical product development. Our focus is on programs receiving devastating health authority responses or needing to create a new regulatory pathway where none exists.", "We do not augment staff or provide ancillary regulatory affairs services. Regulatory strategy, problem solving and pathway creation are our work."] },
      { index: "02", eyebrow: "The method", title: "Critical insight into how regulators think.", paragraphs: ["We provide critical insights at every step of the product development cycle across therapeutic areas and product types.", "We translate discoveries from the research bench and shepherd them through development challenges, avoiding pitfalls until they reach the patient at the bedside."] },
      { index: "03", eyebrow: "The engagement", title: "Solve. Create. Accelerate. Exit.", paragraphs: ["We choose the clients and programs we work with. We transform nonclinical and clinical data, create a path forward, accelerate development and then exit."] },
    ],
  },
  {
    slug: "why-globoscience",
    navLabel: "Why us",
    eyebrow: "The evidence",
    title: "Experience measured in consequential decisions.",
    statement: "Work across products involved in the 10 fastest FDA approvals is a defining point of difference.",
    summary: "The perspective of prescribers, former sponsors and former reviewers—combined with a record of solving difficult regulatory problems.",
    sourcePages: ["/why/", "/testimonial/", "/"],
    sections: [
      { index: "01", eyebrow: "Strategic advantages", title: "Ten reasons clients choose GloboScience.", items: reasons },
      { index: "02", eyebrow: "Point of view", title: "The regulatory problem solver and product development consulting partner of choice.", paragraphs: ["Our solutions work because no two products or programs are alike. From a benefit-risk perspective, we distill scientific and clinical research into its essence so that a regulator gets it.", "GloboScience is the regulatory problem solver and product development consulting partner of choice. — Lorna L. Langdon, Chairwoman"] },
    ],
  },
  {
    slug: "global-network",
    navLabel: "Global",
    eyebrow: "Where we operate",
    title: "Expertise without borders.",
    statement: "Across all therapeutic areas, technologies, routes of administration, dosage forms and company types.",
    summary: "From the laboratory to the approved product label, our expertise and influence extend across more than 100 countries.",
    sourcePages: ["/where/", "/"],
    sections: [
      { index: "01", eyebrow: "Global perspective", title: "Regulatory cues cross borders.", paragraphs: ["Stakeholders influence approvals, while pre- and post-market adverse events directly affect the availability of new medical products. These safety indicators act as regulatory cues for product development and can predict regulatory conservatism.", "We create pathways where no precedent or guidance exists. Because no two products or programs are alike, we distill each scientific and clinical program to the benefit-risk essence a regulator needs to understand."] },
      { index: "02", eyebrow: "Network", title: "Seven offices. Four continents. One integrated team.", items: [
        { title: "Boston", text: "One Washington Mall, Suite #1066, Government Center, Boston, MA 02108 · +1 617 583 5727" },
        { title: "London", text: "11 Westferry Circus, London E14 8RH, UK · +44 74 5128 6444" },
        { title: "Amsterdam", text: "World Trade Center, Strawinskylaan 1, 1077 XW Amsterdam · +31 9 700 503 3004" },
        { title: "Lyon", text: "Tour Part-Dieu, 129 Rue Servient, 69326 Lyon Cedex 3 · +33 7 5793 5000" },
        { title: "Toronto", text: "181 University Ave, Toronto, ON M5H 3M7 · +1 416 907 9455" },
        { title: "LATAM HQ", text: "Entrevalle #62 G-864-F, Alhué, Curacaví, Región Metropolitana, Chile · +56 2 2582 9330" },
        { title: "Rawalpindi", text: "Office #M-91, First Floor, Midway Centrum, 6th Rd, Rawalpindi 46000 · +92 301 9333400" },
      ] },
    ],
  },
];

export const sitePageBySlug = Object.fromEntries(sitePages.map((page) => [page.slug, page]));

export const legacyPageMap = [
  { source: "/", destination: "/", treatment: "Retained as the approved redesigned home." },
  { source: "/who/", destination: "/about", treatment: "Unique company and culture content consolidated into About." },
  { source: "/what/", destination: "/services", treatment: "Service and lifecycle content reorganized by outcome." },
  { source: "/when/", destination: "/approach", treatment: "Engagement criteria combined with methodology." },
  { source: "/where/", destination: "/global-network", treatment: "Global scope combined with the seven-office network." },
  { source: "/why/", destination: "/why-globoscience", treatment: "Mission and evidence integrated without repeated modules." },
  { source: "/how/", destination: "/approach", treatment: "Methodology combined with engagement timing." },
  { source: "/contact-us/", destination: "/contact", treatment: "Canonical contact experience." },
  { source: "/previous-contact/", destination: "/contact", treatment: "Legacy duplicate contact form redirected." },
  { source: "/services/", destination: "/services", treatment: "Legacy template copy archived; canonical services content comes from WHAT." },
  { source: "/testimonial/", destination: "/why-globoscience", treatment: "Legacy placeholder reviews archived; verified chairwoman statement retained." },
  { source: "/sample-page/", destination: "/", treatment: "WordPress sample content archived and excluded from public architecture." },
];
