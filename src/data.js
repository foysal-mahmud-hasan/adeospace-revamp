// All site content, extracted from the original build.
// Images are served locally from /public/images.
const img = (name) => `/images/${name}`;

export const LOGO = img("fea35882b_AdeoSpacelogo11.png");

// Hero -----------------------------------------------------------------------
export const heroWords = ["Brand.", "Strategy.", "AI.", "Execution."];

export const heroStats = [
  { value: 50, suffix: "+", label: "Brands Served", delay: 0.1 },
  { value: 5, suffix: "", label: "Continents", delay: 0.25 },
  { value: 22, suffix: "", label: "AI Agents Live", delay: 0.4 },
  { value: 113, suffix: "%", label: "Peak Sales Uplift", delay: 0.55 },
  { value: 8, suffix: "", label: "AI Programmes", delay: 0.7 },
  { value: 40, prefix: "£", suffix: "K", label: "Avg B2B LTR", delay: 0.85 },
];

// Approach -------------------------------------------------------------------
export const approach = [
  {
    num: "01",
    title: "Diagnose",
    desc: "A rapid situational assessment: stakeholder interviews, data and process audits, competitive scans. One validated problem statement and a clear-eyed view of what actually needs fixing.",
    duration: "2-4 weeks",
  },
  {
    num: "02",
    title: "Design",
    desc: "Strategy and system architecture designed together. Commercial strategy, brand architecture, and AI blueprints are built as one coherent system, not separate workstreams.",
    duration: "4-8 weeks",
  },
  {
    num: "03",
    title: "Deploy",
    desc: "Build and launch by the same team that diagnosed the problem. AI agents, campaigns, training cohorts, and process redesigns are shipped by people with skin in the game.",
    duration: "3-6 months",
  },
  {
    num: "04",
    title: "Drive",
    desc: "An embedded retainer: fractional leadership, performance monitoring, and continuous iteration. The system compounds institutional memory over time. We stay long after the handover.",
    duration: "Ongoing",
  },
];

// Client logo marquee rows ---------------------------------------------------
export const clientRow1 = [
  { name: "Tommy Hilfiger", url: img("d00527a12_download6.png") },
  { name: "Ted Baker", url: img("fe8b80d72_download5.png") },
  { name: "Ralph Lauren", url: img("106d93a3c_5bbc0ebf5eb8e.jpg") },
  { name: "Dojo", url: img("a84cb9326_download7.png") },
  { name: "Robi", url: img("a82bd868b_TalkingTreesStudioPortfolio4.png") },
  { name: "bKash", url: img("75e2eb282_TalkingTreesStudioPortfolio3.png") },
  { name: "Airtel", url: img("0ceffba12_TalkingTreesStudioPortfolio2.png") },
];

export const clientRow2 = [
  { name: "Maggi", url: img("09e9da3df_TalkingTreesStudioPortfolio1.png") },
  { name: "Berger", url: img("36dfe6a27_TalkingTreesStudioPortfolio10.png") },
  { name: "Meril", url: img("85757f89b_TalkingTreesStudioPortfolio11.png") },
  { name: "Toffee", url: img("489cd4f7c_TalkingTreesStudioPortfolio12.png") },
  { name: "Vivo", url: img("d12690a6d_TalkingTreesStudioPortfolio13.png") },
  { name: "Suzuki", url: img("57ef6ff01_TalkingTreesStudioPortfolio14.png") },
  { name: "UCB", url: img("3c64ab040_TalkingTreesStudioPortfolio15.png") },
];

export const clientRow3 = [
  { name: "BSRM", url: img("fb0edd59d_TalkingTreesStudioPortfolio16.png") },
  { name: "Forbes India", url: img("61892144a_TalkingTreesStudioPortfolio17.png") },
  { name: "Hindustan Times", url: img("c4f5ed09c_TalkingTreesStudioPortfolio18.png") },
  { name: "Business Insider", url: img("531833791_TalkingTreesStudioPortfolio19.png") },
  { name: "Entrepreneur", url: img("63d34d33b_TalkingTreesStudioPortfolio20.png") },
  { name: "The Daily Star", url: img("e303f4946_TalkingTreesStudioPortfolio21.png") },
  { name: "Prothom Alo", url: img("64e72c759_TalkingTreesStudioPortfolio22.png") },
];

export const clientRow4 = [
  { name: "Kaler Kantho", url: img("ef1ca2575_TalkingTreesStudioPortfolio23.png") },
  { name: "The Business Standard", url: img("8092e360e_TalkingTreesStudioPortfolio24.png") },
  { name: "Lizol", url: img("de2cb09b1_TalkingTreesStudioPortfolio25.png") },
  { name: "Colin", url: img("063be33ba_TalkingTreesStudioPortfolio26.png") },
  { name: "ZeroCal", url: img("a7f8c7710_TalkingTreesStudioPortfolio27.png") },
  { name: "Seylon", url: img("eff83bae0_TalkingTreesStudioPortfolio28.png") },
  { name: "Allure Gems", url: img("f328fe696_TalkingTreesStudioPortfolio29.png") },
];

// Services -------------------------------------------------------------------
export const services = [
  {
    num: "01",
    title: "Strategy & Advisory",
    short: "Where your business needs to go — and the honest roadmap to get there.",
    desc: "Corporate and growth strategy, market entry and GTM architecture, venture and investment advisory, and development-sector strategy including theory of change, M&E frameworks, and donor compliance. We start with the problem, not the template.",
    tags: ["Market Entry", "Growth Strategy", "GTM Architecture", "Venture Advisory", "Theory of Change"],
  },
  {
    num: "02",
    title: "AI & Digital Transformation",
    short: "Not AI as a talking point. AI as a running system with real outputs.",
    desc: "Agentic AI system design and deployment, executive and technical AI capability-building, data and revenue intelligence, and process automation. AI agents running in production across garment manufacturing and GTM operations. We build what we present.",
    tags: ["Agentic AI", "Process Automation", "AI Training", "Revenue Intelligence", "LLM Deployment"],
  },
  {
    num: "03",
    title: "Brand & Commercial Execution",
    short: "The brand side of growth, executed as precisely as the numbers.",
    desc: "Brand strategy and identity, campaign and trade marketing execution, and AI-assisted product design. Delivered 113% seasonal sales uplift and 121% brand growth. Led campaigns for Le Creuset, AllSaints, and major FMCG brands across five markets.",
    tags: ["Brand Strategy", "Campaign Execution", "Trade Marketing", "Identity Design", "FMCG"],
  },
  {
    num: "04",
    title: "Sector Solutions",
    short: "Deep domain delivery — not generalist thinking applied to specialist problems.",
    desc: "Vertical expertise across RMG and manufacturing modernisation, FMCG and retail growth, fintech and financial services, and EdTech and social-impact ventures. Government engagement on national AI policy and industrial modernisation programmes.",
    tags: ["RMG & Manufacturing", "FMCG & Retail", "Fintech", "Development Sector", "AI Policy"],
  },
];

// Case studies ---------------------------------------------------------------
export const caseStudies = [
  {
    id: "fabricxai",
    category: "AI & Manufacturing",
    brand: "FabricXAI",
    year: "2024",
    tagline: "22 AI Agents. One Factory Floor. Zero Manual Bottlenecks.",
    challenge:
      "A major Bangladeshi garment manufacturer was haemorrhaging orders. The entire operation ran on WhatsApp groups, manual spreadsheets, and the institutional memory of three overworked managers. The floor had not changed in a decade.",
    insight:
      "During the three-week diagnostic, we mapped 14 distinct manual bottlenecks. But the real finding was that these were not process problems — they were information architecture problems. The factory did not need better spreadsheets. It needed a nervous system.",
    response:
      "We designed and deployed FabricXAI — a multi-agent AI platform where 22 specialised agents each handle one operational domain. Buyer qualification, production scheduling, quality control, and shipping compliance all run through agents that coordinate, escalate, and learn in real time.",
    metrics: [
      { value: "22", label: "AI agents deployed" },
      { value: "70%", label: "Coordination overhead cut" },
      { value: "3", label: "New buyer markets opened" },
    ],
    process: [
      { phase: "Diagnose", text: "Full operational audit. 14 bottlenecks mapped by revenue impact." },
      { phase: "Design", text: "Multi-agent architecture with HITL approval gates and ERP integration." },
      { phase: "Deploy", text: "22 agents rolled out over 4 months. Full production in month 5." },
    ],
    accentColor: "#2DD4BF",
  },
  {
    id: "lecreuset",
    category: "Brand & Commercial",
    brand: "Le Creuset",
    year: "2024",
    tagline: "113% Seasonal Uplift. 70% Conversion. Twenty Percent of Total Store Revenue.",
    challenge:
      "Le Creuset did not need awareness — everyone knows the brand. What they needed was conversion. The premium cookware house was entering its critical seasonal window with strong brand equity but a persistent gap between recognition and basket behaviour.",
    insight:
      "The gap was not awareness. It was occasion. Consumer behaviour analysis revealed that seasonal messaging spoke to the brand, not to the buyer moment. Shoppers needed a reason to buy now — a gifting occasion, a culinary milestone — not another brand reminder. AI-informed demand signal interpretation confirmed the hypothesis.",
    response:
      "Redesigned the entire seasonal campaign architecture around gifting moments and culinary occasions. AI-informed consumer behaviour analysis drove channel-specific creative. Real-time floor strategy was deployed. Performance monitoring enabled mid-campaign optimisation.",
    metrics: [
      { value: "113%", label: "Seasonal sales uplift" },
      { value: "70%", label: "Engagement-to-purchase conversion" },
      { value: "20%", label: "Of total store revenue delivered" },
    ],
    process: [
      { phase: "Diagnose", text: "Consumer behaviour analysis. The occasion gap — brand love without purchase triggers." },
      { phase: "Design", text: "Campaign built around gifting moments. AI-informed, channel-specific creative." },
      { phase: "Deploy", text: "Dec 2023 – Mar 2024. Real-time SKU-level monitoring. Mid-campaign optimisation." },
    ],
    accentColor: "#F97316",
  },
  {
    id: "dojo",
    category: "Fintech & AI Sales",
    brand: "Dojo",
    year: "2024",
    tagline: "30+ B2B Deals. £40K Average LTR. AI-Enhanced Pipeline in Regulated Fintech.",
    challenge:
      "Dojo — a fast-growing UK fintech — operated in one of the most competitive regulated markets in the country. Every competitor claimed speed, simplicity, and low fees. The commercial challenge was pipeline velocity in a market drowning in noise.",
    insight:
      "Traditional lead qualification was burning consultant time on unqualified prospects. Applying AI-enhanced lead scoring revealed that the highest-value merchants shared specific behavioural signals that existing CRM workflows completely missed. The pipeline was full. The filter was broken.",
    response:
      "Deployed AI-enhanced lead scoring and propensity modelling to accelerate pipeline conversion velocity. Combined data-driven prospect qualification with consultative B2B sales execution across payment terminals, booking software, and business funding in a fully regulated environment.",
    metrics: [
      { value: "30+", label: "B2B deals closed" },
      { value: "£40K", label: "Average lifetime revenue per client" },
      { value: "20%", label: "Pipeline conversion uplift" },
    ],
    process: [
      { phase: "Diagnose", text: "Pipeline analysis across merchant segments. Qualification gaps identified." },
      { phase: "Design", text: "AI lead scoring model integrated with CRM for automated enrichment." },
      { phase: "Deploy", text: "Oct 2023 – Feb 2024. 30+ deals closed. AI-assisted objection handling." },
    ],
    accentColor: "#818CF8",
  },
  {
    id: "allsaints",
    category: "Retail & Operations",
    brand: "AllSaints",
    year: "2023",
    tagline: "22% of Store Sales. 75% Conversion. Ten Months of Sustained Performance.",
    challenge:
      "AllSaints Bristol — a flagship UK location for the British fashion house — needed to sustain premium sales performance across every seasonal trading period. The challenge was maintaining high conversion in a market where footfall was declining industry-wide.",
    insight:
      "The gap was not in the product or the brand. It was in the floor experience. Consumer footfall patterns revealed that the conversion funnel broke at specific points in the store journey. Redesigning the floor operations around these friction points could dramatically improve the visitor-to-buyer ratio.",
    response:
      "Led floor operations and team coordination at the flagship UK location. Redesigned the consumer journey around identified friction points. Sustained 22% share of total store sales with 75% footfall-to-purchase conversion across all seasonal trading periods — consistently above company benchmarks.",
    metrics: [
      { value: "22%", label: "Share of total store sales" },
      { value: "75%", label: "Footfall-to-purchase conversion" },
      { value: "10", label: "Months of sustained performance" },
    ],
    process: [
      { phase: "Diagnose", text: "Floor traffic and consumer journey mapping. Friction points identified." },
      { phase: "Design", text: "Redesigned floor operations, team coordination, and consumer engagement." },
      { phase: "Deploy", text: "Jan – Oct 2023. Above-benchmark conversion across all seasonal periods." },
    ],
    accentColor: "#F472B6",
  },
];

// Training & capability ------------------------------------------------------
export const training = [
  {
    brand: "NatWest Accelerator",
    category: "Training & AI Capability",
    year: "2025",
    desc: "Agentic AI strategy and LLM deployment workshop for early-stage UK founders. Live multi-agent system demonstrations. 15+ investors. 6-month cohort.",
    accentColor: "#10B981",
  },
  {
    brand: "MedGlobal Bangladesh",
    category: "Training & Healthcare AI",
    year: "2025",
    desc: "AI adoption training for healthcare and humanitarian operations. Governance-first framework for sensitive health data. LLM-assisted clinical documentation.",
    accentColor: "#A855F7",
  },
  {
    brand: "Dojo",
    category: "Training & Sales AI",
    year: "2024",
    desc: "AI-enhanced B2B sales intelligence: LLM-driven lead qualification, AI-assisted objection handling, and automated CRM enrichment for payments consultants.",
    accentColor: "#818CF8",
  },
  {
    brand: "Films 4 Peace",
    category: "Training & Creative AI",
    year: "2024",
    desc: "AI tools for creative content production: generative AI workflows, AI-assisted scriptwriting, synthetic media ethics, and social impact storytelling at scale.",
    accentColor: "#FB923C",
  },
];

// Measured impact stats ------------------------------------------------------
export const impactStats = [
  {
    value: 50,
    suffix: "+",
    label: "Global Brands",
    context: "Clients across fashion, fintech, FMCG, manufacturing, development, and media — on five continents.",
  },
  {
    value: 113,
    suffix: "%",
    label: "Peak Sales Uplift",
    context: "Delivered for Le Creuset in a single seasonal window. Data-led strategy. Not a projection — a result.",
  },
  {
    value: 22,
    suffix: "",
    label: "AI Agents in Production",
    context: "Running live across garment manufacturing operations. Buyer acquisition, QC, shipping — all autonomous.",
  },
  {
    value: 30,
    suffix: "+",
    label: "B2B Deals Closed",
    context: "In four months at Dojo, UK fintech. £40K average lifetime revenue per client. AI-enhanced pipeline.",
  },
  {
    value: 10,
    suffix: "M+",
    label: "Students Reached",
    context: "Via national EdTech partnerships in Bangladesh. 3M daily live learners. Education at scale.",
  },
  {
    value: 8,
    suffix: "",
    label: "AI Programmes Delivered",
    context: "For NatWest Bank, MedGlobal, Dojo, WeGrowr, BomNaln, and Films 4 Peace. Eight organisations. Transformed.",
  },
];

// Ecosystem / institutional lineage ------------------------------------------
export const ecosystem = [
  {
    tag: "MOTHER BRAND",
    name: "Velondra Studio",
    logo: img("1662ef38c_Studio2.png"),
    desc: "Dhaka-based creative production house crafting AV, TVC, OVC, and AI-powered videos for brands that refuse to be ignored. The architectural core of bold, uncompromising creative direction.",
    href: "https://studio.velondra.com/",
    display: "studio.velondra.com",
  },
  {
    tag: "SISTER VENTURE",
    name: "Antarious AI",
    logo: img("102125eae_AntariousMain.png"),
    desc: "The Agentic AI Operating System for high-stakes operations. Powered by Freya, it coordinates reporting, execution, monitoring, and institutional memory across business, government, and NGO workflows.",
    href: "https://www.antarious.com/",
    display: "antarious.com",
  },
  {
    tag: "SISTER VENTURE",
    name: "Clouvie",
    logo: img("fbbc9b8c2_Clouvie_mainlogo.png"),
    desc: "An ML-powered Revenue Intelligence Engine live across the UK, India, and Bangladesh. Turns raw business data into clear decisions through intelligent agents that read, clean, analyse, and visualise automatically.",
    href: "https://clouvie.com/",
    display: "clouvie.com",
  },
];

// Sectors --------------------------------------------------------------------
export const sectors = [
  {
    title: "Garment & Manufacturing",
    desc: "AI agents in production across the RMG value chain. Buyer acquisition, production scheduling, QC, and shipping compliance — all automated.",
  },
  {
    title: "FMCG & Retail",
    desc: "Deep campaign execution for multinationals including ACI, Le Creuset, and Berger. From trade marketing to 113% seasonal sales uplift.",
  },
  {
    title: "Fintech & Financial Services",
    desc: "Revenue intelligence, collection process redesign, and digital product strategy for fintech companies across South Asia and the UK.",
  },
  {
    title: "EdTech & Startups",
    desc: "Venture evaluation, product-market fit assessments, and growth strategy for 37+ startups. From seed to scale.",
  },
  {
    title: "Development & NGOs",
    desc: "Theory of change, M&E frameworks, donor compliance, and AI capability-building for international NGOs and government bodies.",
  },
  {
    title: "Telecom & Media",
    desc: "Brand and campaign strategy for Robi, Airtel, Toffee, and major media properties across Bangladesh, India, and the UK.",
  },
];

// Team -----------------------------------------------------------------------
export const teamTabs = [
  { key: "specialty", label: "Specialties" },
  { key: "brands", label: "Brands" },
  { key: "education", label: "Education" },
];

export const team = [
  {
    name: "Asif Hasan",
    title: "Managing Partner",
    sub: "Strategy & AI Transformation",
    photo: img("49832068b_Asif.png"),
    bio: "Agentic AI architect, enterprise AI trainer, and serial founder. CEO of Antarious AI & Velondra Group. Founder of Clouvie. MSc Bristol.",
    linkedin: "https://www.linkedin.com/in/asif-hasan-joy/",
    specialty: [
      "Agentic AI Systems", "Enterprise AI Consulting", "AI Training", "Venture Building",
      "Retail Management", "B2B Sales", "Brand Building", "Revenue Intelligence",
      "CRO", "VM", "Digital Marketing",
    ],
    brands: [
      "Le Creuset", "AllSaints", "Ralph Lauren", "Hugo Boss", "Tommy Hilfiger",
      "Giorgio Armani", "Ted Baker", "Dojo", "NatWest Bank", "Zara", "Pull & Bear",
      "M&S", "Berger", "Dotlines", "10 Minute School", "PKSF", "MedGlobal",
      "Antarious AI", "Clouvie", "Velondra Studio", "Solinoir", "Sportallia",
    ],
    education: [
      "MSc Management (Marketing), University of Bristol",
      "BBA (Marketing), IBA, University of Rajshahi",
    ],
  },
  {
    name: "Niamul Karim Rafi",
    title: "Consultant",
    sub: "Brand & Commercial Strategy",
    photo: img("05f95fb71_Niamul.jpg"),
    bio: "Brand and trade marketing practitioner. ACI, Asiatic MCL, Don Sumdany Facilitation. Led 121% brand growth in a single year.",
    linkedin: "https://www.linkedin.com/in/nkrafi/",
    specialty: ["Brand Strategy", "Trade Marketing", "FMCG Campaigns", "Development Sector", "Market Research"],
    brands: ["ACI", "Asiatic MCL", "WeGro", "Root", "Don Sumdany Facilitation", "Antarious AI", "Clouvie"],
    education: [
      "Executive MBA, BUP (Bangladesh University of Professionals)",
      "BSc Applied Statistics, University of Dhaka",
    ],
  },
  {
    name: "Shahriyar Ferdous",
    title: "Consultant",
    sub: "Strategy & Operations",
    photo: img("a37d4bd0e_Shahriyar.jpg"),
    bio: "Market entry specialist across UAE, Australia, and the USA. Evaluated 37+ startup ventures. 20% sales growth at ACI.",
    linkedin: "https://www.linkedin.com/in/shahriyar-ferdous/",
    specialty: ["Market Entry & GTM", "Venture Evaluation", "Sales Strategy", "Operations"],
    brands: ["ACI Consumer Brands", "BYLC", "Betopia", "Velondra Studio", "Antarious AI", "Clouvie"],
    education: ["BBA, IBA, Jahangirnagar University"],
  },
  {
    name: "Md. Kamrul Hasan",
    title: "Consultant",
    sub: "Technology & AI Engineering",
    photo: img("1c84d69fc_Kamrul.jpg"),
    bio: "Co-founder and CTO building AI-native software. Architect of FabricXAI — 22+ AI agents in production for garment manufacturing.",
    linkedin: "https://www.linkedin.com/in/mdkamrulh/",
    specialty: ["AI Architecture", "Multi-Agent Systems", "Software Engineering", "Product Development"],
    brands: ["FabricXAI", "Antarious AI", "Clouvie", "Sociofy Technologies"],
    education: ["B.Sc. EEE, BUET", "M.S., University of Dhaka"],
  },
  {
    name: "Md. Maruf Hossain Tuhin",
    title: "Consultant",
    sub: "Development Programmes & Impact",
    photo: img("f2d6d3ea4_Maruf.jpg"),
    bio: "Development professional with 6+ years in donor-funded programmes. Climate resilience, project management, programme design.",
    linkedin: "https://www.linkedin.com/in/md-maruf-hossain-tuhin-308167160/",
    specialty: [
      "Donor-Funded Programmes", "Project Management", "Climate Resilience",
      "Development Impact", "Forestry & Environment",
    ],
    brands: ["UCEP Bangladesh", "Ahsania Mission", "JAAGO Foundation", "ActionAid", "CNRS", "CEGIS", "Oxfam"],
    education: ["MSc Forestry, SUST", "BSc Forestry, SUST"],
  },
];

// Engagement models ----------------------------------------------------------
export const engagement = [
  {
    title: "Rapid Diagnostic",
    desc: "A focused 2-4 week sprint: stakeholder interviews, data audit, validated problem statement, and a prioritised action list. Standalone or the entry point to a full engagement.",
    duration: "2–4 weeks",
  },
  {
    title: "Project Engagement",
    desc: "A defined scope with clear deliverables — strategy design, AI system build, brand architecture, or market entry. Fixed scope, fixed outcomes.",
    duration: "1–6 months",
  },
  {
    title: "Embedded Retainer",
    desc: "Fractional leadership with ongoing delivery. We sit inside your operation, monitor performance, iterate systems, and build institutional memory over time.",
    duration: "Ongoing",
  },
  {
    title: "AI Build Partnership",
    desc: "Co-develop agentic AI systems from architecture through to production deployment. We bring engineering, product, and change management in a single team.",
    duration: "3–12 months",
  },
  {
    title: "Training & Capability",
    desc: "Structured AI literacy and strategy capability-building for executives, management teams, and technical staff. From boardroom to operations.",
    duration: "1–5 days",
  },
  {
    title: "Development Sector",
    desc: "Specialised engagements for NGOs and government bodies: theory of change design, M&E frameworks, donor reporting, and AI readiness assessments.",
    duration: "Flexible",
  },
];

// Contact / nav --------------------------------------------------------------
export const contactSectors = ["Commercial", "Development & Social Impact", "Not sure yet"];

export const navLinks = [
  { label: "Approach", href: "#approach" },
  { label: "Services", href: "#services" },
  { label: "Sectors", href: "#sectors" },
  { label: "Team", href: "#team" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Contact", href: "#contact" },
];

export const ventureLinks = [
  { label: "Velondra Studio", href: "https://studio.velondra.com/" },
  { label: "Antarious AI", href: "https://www.antarious.com/" },
  { label: "Clouvie", href: "https://clouvie.com/" },
];

export const contactDetails = {
  email: "hello@adeospace.com",
  phone: "+880 1832 311826",
  location: "Dhaka, Bangladesh",
};
