import posterHqImg from '../../../src/assets/images/meridian_poster_hq_1796802288681.jpg';
import boardroomImg from '../../../src/assets/images/meridian_boardroom_1796802286959.jpg';
import operationsImg from '../../../src/assets/images/meridian_operations_1796802288260.jpg';
import portraitFounderImg from '../../../src/assets/images/meridian_portrait_founder_1796802286904.jpg';
import portraitExecImg from '../../../src/assets/images/meridian_portrait_exec_1796802289391.jpg';
import insightsStudioImg from '../../../src/assets/images/meridian_insights_workspace_1796802287723.jpg';
import frameworkSvg from '../assets/meridian-framework.svg';
import growthDiagramSvg from '../assets/meridian-growth-diagram.svg';
import officeMapSvg from '../assets/meridian-office-map.svg';

export type ServiceSlug =
  | 'business-strategy'
  | 'management-consulting'
  | 'operational-excellence'
  | 'digital-transformation'
  | 'growth-planning'
  | 'business-development';

export type CaseStudySlug =
  | 'northbridge-manufacturing-supply-chain'
  | 'veridian-financial-operating-model'
  | 'kestrel-healthcare-network-integration'
  | 'halcyon-retail-pricing-architecture';

export type InsightSlug =
  | 'disciplined-capital-allocation-cycles'
  | 'boardroom-alignment-post-merger'
  | 'resilient-regional-supply-chains'
  | 'practical-ai-governance-enterprise'
  | 'b2b-pricing-power-mature-markets';

export type MeridianPageRoute =
  | 'home'
  | 'about'
  | 'services'
  | `services/${ServiceSlug}`
  | 'industries'
  | 'case-studies'
  | `case-studies/${CaseStudySlug}`
  | 'insights'
  | `insights/${InsightSlug}`
  | 'leadership'
  | 'contact'
  | 'consultation';

export type CaseStudyCategory = 'All' | 'Strategy' | 'Operations' | 'Digital' | 'Growth';
export type InsightCategory = 'All' | 'Strategy' | 'Leadership' | 'Operations' | 'Technology' | 'Growth';

export interface BusinessService {
  slug: ServiceSlug;
  number: string;
  name: string;
  tagline: string;
  introduction: string;
  challenge: string;
  coverage: string[];
  outcomes: string[];
  engagementModel: string;
  image: string;
  imageAlt: string;
}

export interface IndustrySector {
  id: string;
  number: string;
  name: string;
  overview: string;
  challenges: string[];
  capabilities: string[];
  relatedService: ServiceSlug;
}

export interface CaseStudyItem {
  slug: CaseStudySlug;
  category: Exclude<CaseStudyCategory, 'All'>;
  clientName: string;
  industry: string;
  title: string;
  challenge: string;
  approach: string;
  workUndertaken: string[];
  demoResults: { metric: string; label: string }[];
  summary: string;
  image: string;
  imageAlt: string;
}

export interface InsightArticle {
  slug: InsightSlug;
  category: Exclude<InsightCategory, 'All'>;
  featured?: boolean;
  title: string;
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
}

export interface LeadershipProfile {
  id: string;
  name: string;
  role: string;
  isFounder?: boolean;
  tenure: string;
  bio: string;
  expertise: string[];
  portrait: string;
  portraitAlt: string;
}

export interface ClientTestimonial {
  id: string;
  quote: string;
  executiveName: string;
  title: string;
  company: string;
}

export const CASE_STUDY_CATEGORIES: CaseStudyCategory[] = [
  'All',
  'Strategy',
  'Operations',
  'Digital',
  'Growth',
];

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  'All',
  'Strategy',
  'Leadership',
  'Operations',
  'Technology',
  'Growth',
];

export const MERIDIAN_SERVICES: BusinessService[] = [
  {
    slug: 'business-strategy',
    number: '01',
    name: 'Business Strategy',
    tagline: 'Sharper portfolio choices, competitive positioning, and multi-year capital allocation.',
    introduction:
      'We partner with chief executives and boards to simplify strategic priorities, assess structural unit economics, and build durable competitive advantages across core and adjacent markets.',
    challenge:
      'Growing enterprises frequently dilute capital and executive attention across competing initiatives without clear threshold metrics or defensible market differentiation.',
    coverage: [
      'Corporate & business-unit portfolio assessment',
      'Competitive moat & market profit-pool analysis',
      'Three-to-five-year capital allocation roadmaps',
      'Board-ready scenario stress testing & M&A screening',
    ],
    outcomes: [
      'Clear capital prioritization tied directly to return on invested capital',
      'Unified executive scorecard eliminating redundant initiatives',
      'Actionable market-entry or divestiture sequencing',
    ],
    engagementModel: '8–12 Week Executive Strategy Sprint',
    image: boardroomImg,
    imageAlt: 'Senior executives reviewing multi-year corporate strategy around walnut conference table',
  },
  {
    slug: 'management-consulting',
    number: '02',
    name: 'Management Consulting',
    tagline: 'Organizational architecture, executive governance, and decision clarity at scale.',
    introduction:
      'As companies expand across regions and product lines, structural friction slows accountability. We redesign reporting models, decision rights, and cross-functional governance.',
    challenge:
      'Matrix complexity and overlapping committee approvals stall critical commercial decisions and obscure end-to-end P&L ownership.',
    coverage: [
      'Operating model & reporting-span redesign',
      'Executive decision-rights governance (RACI clarity)',
      'Post-merger cultural & leadership integration',
      'Incentive alignment across regional business units',
    ],
    outcomes: [
      'Shorter executive decision cycle times across divisions',
      'Single-point P&L accountability for core value streams',
      'Higher leadership retention during organizational transitions',
    ],
    engagementModel: '10–16 Week Organizational Transformation',
    image: posterHqImg,
    imageAlt: 'Meridian Partners corporate advisory headquarters atrium',
  },
  {
    slug: 'operational-excellence',
    number: '03',
    name: 'Operational Excellence',
    tagline: 'Lean throughput, resilient supply networks, and disciplined margin expansion.',
    introduction:
      'We work directly alongside plant directors, logistics leaders, and service delivery teams to eliminate bottlenecks, stabilize supplier quality, and unlock working capital.',
    challenge:
      'Rising input volatility and fragmented procurement contracts erode operating margins even when top-line revenue remains healthy.',
    coverage: [
      'End-to-end supply chain resilience & dual-sourcing',
      'Manufacturing throughput & changeover reduction',
      'Procurement category consolidation & contract renegotiation',
      'Working capital & inventory-turn optimization',
    ],
    outcomes: [
      'Measurable reduction in unit production and fulfillment cost',
      'Lower stockout risk through regional supplier buffers',
      'Freed cash flow reinvested into core growth assets',
    ],
    engagementModel: '12–20 Week Floor-to-Board Program',
    image: operationsImg,
    imageAlt: 'Engineers reviewing manufacturing operations workflow on glass mezzanine',
  },
  {
    slug: 'digital-transformation',
    number: '04',
    name: 'Digital Transformation',
    tagline: 'Pragmatic enterprise modernization, data governance, and workflow automation.',
    introduction:
      'Technology investments succeed only when tied to commercial workflows. We help leadership select, govern, and integrate core ERP, data, and AI capabilities without disruption.',
    challenge:
      'Legacy silos and disconnected software purchases create manual reconciliation overhead while failing to equip frontline teams with trusted data.',
    coverage: [
      'Enterprise technology & ERP rationalization roadmaps',
      'Data architecture governance & executive reporting',
      'Practical workflow automation & human-in-the-loop AI policy',
      'Vendor evaluation, total-cost-of-ownership & change adoption',
    ],
    outcomes: [
      'Consolidated software footprint with lower licensing waste',
      'Reliable single-source financial and operational visibility',
      'Structured adoption cadence minimizing frontline downtime',
    ],
    engagementModel: '12–24 Week Modernization Advisory',
    image: insightsStudioImg,
    imageAlt: 'Corporate advisory analysts examining technology architecture reports',
  },
  {
    slug: 'growth-planning',
    number: '05',
    name: 'Growth Planning',
    tagline: 'Disciplined pricing architecture, segment expansion, and recurring revenue rigor.',
    introduction:
      'Sustainable top-line growth requires matching pricing structure, sales capacity, and customer retention economics rather than relying purely on acquisition spend.',
    challenge:
      'Discount leakage, under-priced enterprise tiers, and misaligned regional quotas hold back profitable revenue expansion.',
    coverage: [
      'B2B value-based pricing & packaging architecture',
      'Customer lifetime value & net retention diagnostics',
      'Geographic & vertical expansion sequencing',
      'Sales productivity & territory coverage modeling',
    ],
    outcomes: [
      'Realized gross margin lift via structured pricing tiers',
      'Balanced pipeline coverage across core enterprise segments',
      'Predictable multi-quarter expansion forecasting',
    ],
    engagementModel: '8–14 Week Commercial Growth Blueprint',
    image: growthDiagramSvg,
    imageAlt: 'Illustrative corporate margin and revenue growth trajectory chart',
  },
  {
    slug: 'business-development',
    number: '06',
    name: 'Business Development',
    tagline: 'Strategic partnerships, enterprise account frameworks, and channel architecture.',
    introduction:
      'We help B2B leaders structure high-trust channel alliances, refine enterprise pursuit playbooks, and enter regulated institutional accounts methodically.',
    challenge:
      'Long enterprise procurement cycles and ad-hoc partnership agreements leave revenue teams with inconsistent win rates and unclear partner economics.',
    coverage: [
      'Strategic alliance & distribution partner structuring',
      'Enterprise account pursuit & RFP governance playbooks',
      'Joint venture commercial feasibility & term frameworks',
      'Executive stakeholder engagement strategies',
    ],
    outcomes: [
      'Higher qualification precision on multi-year B2B accounts',
      'Clear revenue-sharing governance across distribution partners',
      'Repeatable enterprise win-review & account expansion routines',
    ],
    engagementModel: '6–12 Week Commercial Partnership Sprint',
    image: frameworkSvg,
    imageAlt: 'Meridian Partners three-phase corporate execution framework diagram',
  },
];

export const MERIDIAN_INDUSTRIES: IndustrySector[] = [
  {
    id: 'ind-tech',
    number: '01',
    name: 'Technology',
    overview:
      'Advising B2B software, cloud infrastructure, and hardware engineering firms transitioning from founder-led scale to durable enterprise governance.',
    challenges: [
      'Balancing R&D investment against disciplined operating margins',
      'Transitioning from transactional licensing to multi-year enterprise contracts',
    ],
    capabilities: [
      'Pricing & packaging architecture',
      'Enterprise go-to-market productivity',
      'Post-acquisition platform integration',
    ],
    relatedService: 'growth-planning',
  },
  {
    id: 'ind-finance',
    number: '02',
    name: 'Financial Services',
    overview:
      'Supporting commercial banks, specialty insurers, and asset managers modernizing core servicing operations and compliance workflows.',
    challenges: [
      'Legacy back-office cost ratios compressing net interest and fee margins',
      'Fragmented client onboarding across institutional wealth desks',
    ],
    capabilities: [
      'Operating model simplification',
      'Core process automation',
      'Commercial client retention strategy',
    ],
    relatedService: 'management-consulting',
  },
  {
    id: 'ind-health',
    number: '03',
    name: 'Healthcare',
    overview:
      'Partnering with regional hospital networks, medical device manufacturers, and life-science operators to improve care capacity and supply reliability.',
    challenges: [
      'Scheduling bottlenecks across outpatient diagnostics and clinical staffing',
      'Complex procurement fragmentation across multi-site hospital groups',
    ],
    capabilities: [
      'Network capacity & throughput modeling',
      'Medical supply-chain consolidation',
      'Digital clinical workflow alignment',
    ],
    relatedService: 'operational-excellence',
  },
  {
    id: 'ind-mfg',
    number: '04',
    name: 'Manufacturing',
    overview:
      'Working on-site with industrial precision engineers, packaging groups, and automotive tier-one suppliers across multi-plant networks.',
    challenges: [
      'Single-region component exposure and volatile freight lead times',
      'Unplanned line downtime and high SKU changeover friction',
    ],
    capabilities: [
      'Plant OEE & throughput optimization',
      'Regional dual-sourcing programs',
      'Working capital discipline',
    ],
    relatedService: 'operational-excellence',
  },
  {
    id: 'ind-retail',
    number: '05',
    name: 'Retail & Consumer',
    overview:
      'Helping multi-channel consumer brands and specialty distributors rationalize assortment complexity, markdown cadence, and store-to-warehouse economics.',
    challenges: [
      'Excess seasonal inventory tying up operating cash reserves',
      'Margin dilution across uncoordinated wholesale and direct channels',
    ],
    capabilities: [
      'Assortment & markdown architecture',
      'Omnichannel fulfillment economics',
      'Direct-to-consumer retention planning',
    ],
    relatedService: 'business-strategy',
  },
  {
    id: 'ind-prof',
    number: '06',
    name: 'Professional Services',
    overview:
      'Advising engineering consultancies, legal partnerships, and B2B advisory groups scaling regional offices without eroding utilization or partner culture.',
    challenges: [
      'Uneven utilization across senior practice groups and offices',
      'Manual resource forecasting across multi-year client retainers',
    ],
    capabilities: [
      'Practice governance & partner compensation alignment',
      'Key account expansion frameworks',
      'Service delivery standardization',
    ],
    relatedService: 'business-development',
  },
];

export const MERIDIAN_CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: 'northbridge-manufacturing-supply-chain',
    category: 'Operations',
    clientName: 'Northbridge Precision Corp (Fictional Sample)',
    industry: 'Manufacturing',
    title: 'Rebuilding multi-plant supply resilience and cutting unit conversion costs',
    challenge:
      'A multi-site industrial components manufacturer faced recurring component shortages and 14-week customer lead times due to single-region sourcing.',
    approach:
      'Meridian Partners mapped bill-of-materials vulnerabilities across 340 critical parts, qualified regional dual-source vendors, and redesigned plant scheduling cadence.',
    workUndertaken: [
      '12-week diagnostic across four regional fabrication plants',
      'Dual-sourcing qualification playbook for top 85 bottleneck SKUs',
      'Weekly sales-and-operations planning (S&OP) governance launch',
    ],
    demoResults: [
      { metric: '-22%', label: 'Illustrative Lead-Time Reduction' },
      { metric: '+380 bps', label: 'Demo Gross Margin Improvement' },
      { metric: '$14.2M', label: 'Simulated Working Capital Freed' },
    ],
    summary:
      'Illustrative demonstration case showing how structured supplier diversification and disciplined plant cadence stabilize industrial delivery reliability.',
    image: operationsImg,
    imageAlt: 'Industrial operations advisors inspecting assembly metrics from glass gallery',
  },
  {
    slug: 'veridian-financial-operating-model',
    category: 'Strategy',
    clientName: 'Veridian Commercial Bank (Fictional Sample)',
    industry: 'Financial Services',
    title: 'Simplifying regional commercial lending governance and underwriting turnaround',
    challenge:
      'Middle-market borrowers waited over three weeks for credit approvals across overlapping regional committees, losing deals to faster competitors.',
    approach:
      'Our team restructured credit committee thresholds, consolidated redundant compliance handoffs, and clarified single-owner relationship accountability.',
    workUndertaken: [
      'Decision-rights audit across 11 commercial lending desks',
      'Tiered credit underwriting authority redesign',
      'Unified digital intake checklist replacing duplicate forms',
    ],
    demoResults: [
      { metric: '42%', label: 'Faster Credit Turnaround (Demo)' },
      { metric: '18%', label: 'Illustrative Relationship Growth' },
      { metric: '3 Tiers', label: 'Simplified Governance Layers' },
    ],
    summary:
      'Fictional showcase study illustrating governance clarity and faster commercial response without weakening credit risk discipline.',
    image: boardroomImg,
    imageAlt: 'Senior leadership team reviewing lending operating model in glass boardroom',
  },
  {
    slug: 'kestrel-healthcare-network-integration',
    category: 'Digital',
    clientName: 'Kestrel Regional Health (Fictional Sample)',
    industry: 'Healthcare',
    title: 'Unifying diagnostic scheduling and procurement data across twelve clinics',
    challenge:
      'Following three regional acquisitions, clinic directors operated disconnected scheduling tools and duplicated medical supply contracts.',
    approach:
      'Meridian Partners led an ERP data harmonization blueprint paired with consolidated group purchasing standards across imaging and lab consumables.',
    workUndertaken: [
      'Cross-clinic scheduling & equipment utilization audit',
      'Master vendor catalog rationalization from 190 to 48 suppliers',
      'Executive operating dashboard design for daily clinic throughput',
    ],
    demoResults: [
      { metric: '+19%', label: 'Sample Diagnostic Slot Capacity' },
      { metric: '11.4%', label: 'Illustrative Supply Spend Savings' },
      { metric: '12 Sites', label: 'Unified Reporting Cadence' },
    ],
    summary:
      'Demonstration engagement highlighting pragmatic systems consolidation and measurable clinical scheduling capacity gains.',
    image: insightsStudioImg,
    imageAlt: 'Healthcare advisory team analyzing multi-clinic capacity models',
  },
  {
    slug: 'halcyon-retail-pricing-architecture',
    category: 'Growth',
    clientName: 'Halcyon Goods Group (Fictional Sample)',
    industry: 'Retail & Consumer',
    title: 'Restructuring wholesale-to-direct pricing tiers and markdown discipline',
    challenge:
      'Uncontrolled promotional discounting eroded specialty retail margin while masking top-performing heritage product lines.',
    approach:
      'Our commercial strategy group segmented SKU price elasticity across core categories and built an automated seasonal markdown guardrail framework.',
    workUndertaken: [
      'Transaction-level price waterfall & discount leakage diagnostic',
      'Good-Better-Best assortment tiering across 1,400 SKUs',
      'Buyer & merchant gross-margin incentive alignment',
    ],
    demoResults: [
      { metric: '+440 bps', label: 'Demo Realized Margin Lift' },
      { metric: '-29%', label: 'Sample End-of-Season Markdowns' },
      { metric: '6 Months', label: 'Full Assortment Rollout' },
    ],
    summary:
      'Illustrative commercial growth case study demonstrating how disciplined price-architecture governance protects brand equity and profitability.',
    image: growthDiagramSvg,
    imageAlt: 'Sample operating margin expansion diagram across quarterly rollout',
  },
];

export const MERIDIAN_INSIGHTS: InsightArticle[] = [
  {
    slug: 'disciplined-capital-allocation-cycles',
    category: 'Strategy',
    featured: true,
    title: 'Capital Allocation Discipline in Uncertain Macro Cycles',
    date: 'November 2026 · Sample Publication',
    readTime: '6 min read',
    author: 'Claire Bennett (Sample Managing Partner)',
    excerpt:
      'Why leading mid-cap and enterprise boards separate core resilience spending from speculative expansion—and how quarterly stage-gates prevent capital drift.',
    paragraphs: [
      'During periods of elevated borrowing costs and shifting demand curves, corporate strategy is tested less by ambition than by what leadership chooses to pause. Across our illustrative advisory diagnostics, organizations often maintain twenty or more active strategic initiatives when capital and senior talent can realistically execute five.',
      'High-performing executive teams establish a clean two-tier allocation model: non-negotiable maintenance investments protecting unit economics and customer retention, alongside ring-fenced growth bets gated by objective 90-day commercial milestones.',
      'Rather than locking annual budgets rigidly twelve months in advance, quarterly capital reviews allow chief financial officers and business-unit presidents to reallocate uncommitted funds toward segments demonstrating genuine pricing power and operational readiness.',
    ],
    image: insightsStudioImg,
    imageAlt: 'Meridian research team reviewing capital allocation models',
  },
  {
    slug: 'boardroom-alignment-post-merger',
    category: 'Leadership',
    title: 'The First Ninety Days of Post-Merger Executive Alignment',
    date: 'October 2026 · Sample Publication',
    readTime: '5 min read',
    author: 'David Chen (Sample Strategy Partner)',
    excerpt:
      'Acquisition thesis models frequently fail in execution not because of valuation math, but because decision rights remain ambiguous across combined leadership teams.',
    paragraphs: [
      'Once an acquisition closes, operational momentum depends on answering three structural questions within the first thirty days: who owns shared enterprise accounts, which technology stack becomes the system of record, and how regional P&L authority is structured.',
      'Leaving parallel committees intact under the guise of cultural sensitivity typically prolongs uncertainty for frontline teams. Clear, transparent governance charters preserve morale far better than vague consensus.',
    ],
    image: boardroomImg,
    imageAlt: 'Executive leadership alignment briefing in corporate boardroom',
  },
  {
    slug: 'resilient-regional-supply-chains',
    category: 'Operations',
    title: 'Designing Regional Supply Buffers Without Bloating Working Capital',
    date: 'September 2026 · Sample Publication',
    readTime: '7 min read',
    author: 'Claire Bennett (Sample Managing Partner)',
    excerpt:
      'Moving beyond fragile just-in-time networks requires selective dual-sourcing on high-impact assemblies rather than stockpiling uniform safety inventory.',
    paragraphs: [
      'Blindly doubling safety stock across every SKU locks millions of dollars inside warehouse aisles while failing to protect the specific custom components that actually halt assembly lines.',
      'By segmenting parts by lead-time volatility and margin contribution, manufacturing leaders can establish qualified regional backup suppliers strictly for the top 15 percent of high-risk components while keeping commodity inventory lean.',
    ],
    image: operationsImg,
    imageAlt: 'Operations analysts inspecting modern plant supply floor',
  },
  {
    slug: 'practical-ai-governance-enterprise',
    category: 'Technology',
    title: 'Pragmatic Workflow Automation Before Speculative AI Pilots',
    date: 'August 2026 · Sample Publication',
    readTime: '5 min read',
    author: 'David Chen (Sample Strategy Partner)',
    excerpt:
      'Before deploying autonomous tools, enterprises achieve faster payback by cleaning master customer data and eliminating manual handoffs across ERP and billing.',
    paragraphs: [
      'Many organizations launch isolated AI experiments atop fragmented spreadsheets and inconsistent product catalogs. Predictably, adoption stalls when executives cannot verify underlying financial accuracy.',
      'Treating data hygiene, access permissions, and workflow standardization as Phase One creates durable infrastructure where targeted automation delivers measurable time savings inside finance, procurement, and customer support.',
    ],
    image: posterHqImg,
    imageAlt: 'Modern corporate headquarters atrium representing structured enterprise systems',
  },
  {
    slug: 'b2b-pricing-power-mature-markets',
    category: 'Growth',
    title: 'Closing Discount Leakage in Mature B2B Enterprise Accounts',
    date: 'July 2026 · Sample Publication',
    readTime: '6 min read',
    author: 'Elena Morales (Sample Commercial Director)',
    excerpt:
      'Even a two-percent reduction in unapproved discretionary sales discounting routinely outperforms double-digit unit volume expansion in bottom-line EBITDA impact.',
    paragraphs: [
      'Sales teams often grant habitual end-of-quarter concessions without capturing reciprocal multi-year term commitments or volume guarantees. Over three budget cycles, invoice realization drifts silently downward.',
      'Establishing clear value-based packaging fences and automated approval guardrails empowers account executives to defend price integrity while offering structured flexibility on payment cadence or service tiers.',
    ],
    image: frameworkSvg,
    imageAlt: 'Three-phase advisory operating model framework diagram',
  },
];

export const MERIDIAN_LEADERSHIP: LeadershipProfile[] = [
  {
    id: 'lead-claire',
    name: 'Claire Bennett (Sample Profile)',
    role: 'Founder & Senior Managing Partner',
    isFounder: true,
    tenure: '22 Years Advisory Experience (Fictional Bio)',
    bio: 'In this demonstration profile, Claire leads Meridian Partners’ corporate strategy and board advisory practice, focusing on capital allocation, industrial turnarounds, and cross-border governance.',
    expertise: [
      'Corporate Portfolio Strategy',
      'Board & Capital Governance',
      'M&A Integration Leadership',
    ],
    portrait: portraitFounderImg,
    portraitAlt: 'Editorial portrait of fictional Founder Claire Bennett in navy blazer',
  },
  {
    id: 'lead-david',
    name: 'David Chen (Sample Profile)',
    role: 'Managing Partner · Operations & Technology',
    tenure: '18 Years Executive Advisory (Fictional Bio)',
    bio: 'David oversees supply-chain transformation and enterprise technology modernization engagements across manufacturing, financial institutions, and multi-site healthcare systems.',
    expertise: [
      'Supply Chain Resilience',
      'Enterprise ERP & Data Governance',
      'Operating Model Redesign',
    ],
    portrait: portraitExecImg,
    portraitAlt: 'Editorial portrait of fictional Managing Partner David Chen beside oak office panels',
  },
  {
    id: 'lead-elena',
    name: 'Elena Morales (Sample Profile)',
    role: 'Partner · Commercial Growth & Pricing',
    tenure: '14 Years Commercial Strategy (Fictional Bio)',
    bio: 'Elena advises B2B revenue leaders on enterprise pricing architecture, channel alliance design, and sustainable account expansion frameworks.',
    expertise: [
      'B2B Value Pricing Architecture',
      'Strategic Channel Alliances',
      'Commercial Due Diligence',
    ],
    portrait: insightsStudioImg,
    portraitAlt: 'Senior advisory team collaborating on commercial strategy',
  },
];

export const MERIDIAN_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 'test-1',
    quote:
      'Meridian Partners brought immediate analytical calm to a complex multi-plant restructuring—translating board objectives into floor-level schedules our plant managers owned.',
    executiveName: 'Martin Halvorsen (Sample Executive)',
    title: 'Chief Operating Officer',
    company: 'Northbridge Precision Corp (Demo)',
  },
  {
    id: 'test-2',
    quote:
      'Rather than handing us a two-hundred-page deck, their partners worked side by side with our credit committee to cut lending turnaround nearly in half.',
    executiveName: 'Sophia Patel (Sample Executive)',
    title: 'EVP Commercial Banking',
    company: 'Veridian Financial (Demo)',
  },
  {
    id: 'test-3',
    quote:
      'Their pricing guardrail reset paid back the advisory engagement within two quarters while strengthening how our enterprise sales directors position value.',
    executiveName: 'Thomas Wright (Sample Executive)',
    title: 'Chief Revenue Officer',
    company: 'Halcyon Goods Group (Demo)',
  },
];

export const MERIDIAN_TIMELINE = [
  {
    year: '2014',
    title: 'Founding Advisory Practice',
    detail: 'Established in this fictional narrative to provide senior-only strategic counsel to mid-market industrials and financial firms.',
  },
  {
    year: '2018',
    title: 'Operations & Digital Practice Launch',
    detail: 'Expanded from board strategy into floor-level supply chain resilience and pragmatic ERP modernization.',
  },
  {
    year: '2022',
    title: 'Multi-Sector Expansion',
    detail: 'Added dedicated Healthcare Capacity and Commercial Pricing advisory desks supporting complex multi-site organizations.',
  },
  {
    year: '2026',
    title: 'Integrated Corporate Transformation',
    detail: 'Serving fictional demonstration clients across six core industries with unified strategy, operations, and execution rigor.',
  },
];

export const MERIDIAN_VALUES = [
  {
    number: '01',
    title: 'Evidence Over Consensus',
    body: 'Every recommendation is anchored in transaction-level unit economics and verifiable operational throughput rather than conventional industry buzzwords.',
  },
  {
    number: '02',
    title: 'Senior Principal Ownership',
    body: 'Partners who scope client engagements remain directly accountable through executive rollout and frontline handoff.',
  },
  {
    number: '03',
    title: 'Calm Execution Under Complexity',
    body: 'We simplify reporting layers, eliminate competing priorities, and measure success strictly by durable business outcomes.',
  },
];

export const MERIDIAN_CONTACT_INFO = {
  disclaimer: 'Fictional Demonstration Company & Address · Non-Real Advisory Firm',
  firmName: 'Meridian Partners Advisory',
  addressLine1: '450 Harbor Exchange, Suite 2800',
  addressLine2: 'Chicago, IL 60606 (Sample Demonstration Office)',
  phone: '(312) 555-0182',
  email: 'advisory@meridianpartners-demo.example',
  hours: [
    { label: 'Monday – Friday', value: '8:00 AM – 6:30 PM CT' },
    { label: 'Executive Briefing Desk', value: 'By Scheduled Appointment' },
    { label: 'Response Cadence (Demo)', value: 'Within 1 Business Day' },
  ],
};

export {
  posterHqImg as MERIDIAN_HQ_IMG,
  boardroomImg as MERIDIAN_BOARDROOM_IMG,
  operationsImg as MERIDIAN_OPERATIONS_IMG,
  insightsStudioImg as MERIDIAN_STUDIO_IMG,
  frameworkSvg as MERIDIAN_FRAMEWORK_SVG,
  growthDiagramSvg as MERIDIAN_GROWTH_SVG,
  officeMapSvg as MERIDIAN_OFFICE_MAP_SVG,
};
