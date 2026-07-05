import { Capability, Brief, Signal, ExpertNode, Engagement } from "./types";

export const CAPABILITIES: Capability[] = [
  {
    id: "intel",
    title: "Strategic Intelligence",
    subtitle: "Policy Monitoring & Predictive Insights",
    description: "Anticipate regulatory friction and legislative updates before they enter the public debate. FLS monitors deep-level institutional drafts across the Atlantic community.",
    details: [
      "Early-stage draft tracking (18–36 months pre-policy)",
      "EU Commission legislative agenda analysis",
      "UK White Paper policy parsing",
      "Restricted policy alignment wind-tunneling"
    ],
    metric: "3-5 Pages",
    metricLabel: "Horizon Notes Briefings",
    bgSymbol: "M 10 50 L 90 50 M 50 10 L 50 90 M 20 20 L 80 80 M 80 20 L 20 80"
  },
  {
    id: "gov",
    title: "Government Affairs",
    subtitle: "Strategic Stakeholder Alignment",
    description: "Navigate complex multi-lateral systems of power with precise advocacy strategies. We design elegant communication frameworks that treat policymakers as peers.",
    details: [
      "Multi-jurisdictional stakeholder mapping",
      "Corporate position framing & peer alignment",
      "Joint-venture consortium coordination",
      "Regulator feedback loop management"
    ],
    metric: "70-100",
    metricLabel: "Key Parliament Contacts",
    bgSymbol: "M 20 80 C 20 50, 80 50, 80 80 M 50 20 A 15 15 0 1 1 50 50"
  },
  {
    id: "geo",
    title: "Geopolitical Advisory",
    subtitle: "Risk Audit & Market Cleansing",
    description: "Identify under-the-radar sovereign changes, regional frictions, and cross-border sanctions risks. Empowering boardrooms with rigorous geostrategic planning.",
    details: [
      "FDI and Investment Screening (e.g., CFIUS, NS&I)",
      "Critical Minerals and Supply Chain Resilience audits",
      "Sanctions compliance and operational mapping",
      "Dual-use technology trade corridor assessment"
    ],
    metric: "360°",
    metricLabel: "Sovereign Risk Coverage",
    bgSymbol: "M 10 90 L 50 10 L 90 90 Z M 10 90 L 50 60 L 90 90"
  },
  {
    id: "net",
    title: "Strategic Networks",
    subtitle: "Sovereign Relationships & Alliances",
    description: "Activate access to elite specialized circles across capitals. We map complex political dependencies to forge structural public-private alliances.",
    details: [
      "Cross-border consensus building",
      "Non-partisan stakeholder alliances",
      "Track-1.5 diplomatic facilitation",
      "Sovereign wealth policy integration"
    ],
    metric: "100+",
    metricLabel: "Elite Senior Advisors",
    bgSymbol: "M 50 10 C 20 10, 20 90, 50 90 C 80 90, 80 10, 50 10 Z"
  }
];

export const METHOD_STAGES = [
  {
    phase: "Phase I",
    name: "Mapping & Discovery",
    duration: "Month 1-3",
    description: "We reconstruct the underlying institutional networks and unspoken policy incentives driving regulatory change. We isolate the signals from the headlines.",
    points: [
      "Identification of early-stage policy sponsors & drafters",
      "Mapping sovereign capital and security agendas",
      "Baseline geopolitical risk vectors defined"
    ]
  },
  {
    phase: "Phase II",
    name: "Interpretation & Early-Warning",
    duration: "Month 3-6",
    description: "We decipher draft revisions and internal policy drafts. Clients receive objective insights on how sovereign shifts alter their operating margin.",
    points: [
      "Scenario wind-tunneling for proposed legislative changes",
      "Analysis of committee feedback and minority dissent files",
      "Bespoke Horizon Reports with direct boardroom metrics"
    ]
  },
  {
    phase: "Phase III",
    name: "Engagement Strategy",
    duration: "Ongoing",
    description: "Before policy solidifies, we formulate long-term advocacy campaigns. We coordinate public-interest positions to ensure client interests align with state objectives.",
    points: [
      "Building multi-corporate policy coalitions",
      "Scientific and regulatory evidence positioning",
      "Bespoke track-1.5 roundtable coordination"
    ]
  },
  {
    phase: "Phase IV",
    name: "Durable Compliance & Premium Outcomes",
    duration: "Horizon Core",
    description: "Establish a resilient operating posture that welcomes future sovereign scrutiny, ensuring ongoing stability through changing political landscapes.",
    points: [
      "National Security Investment pre-clearance pathways",
      "Supply chain fortification against sanctions exposure",
      "Sustained institutional trust and strategic peer status"
    ]
  }
];

// Pre-generated coordinates for 85 nodes to ensure visual beauty and absolute stability
// Colors: Gold (diplomat), Blue (expert), Green (energy), Red (defense)
const nodeTypes: Array<"diplomat" | "expert" | "energy" | "defense"> = [
  "diplomat", "expert", "energy", "defense"
];

const specialties = {
  diplomat: ["Strategic Consensus", "Multilateral Treaties", "Crisis Diplomacy", "Statecraft Protocols"],
  expert: ["Competition Law", "Maritime Logistics", "FDI Screening", "AI & Quantum Trilogues"],
  energy: ["Critical Minerals Accord", "Hydrogen Corridor", "North Sea Interconnectors", "Grid Resilience"],
  defense: ["Dual-Use Safeguards", "Sovereign Supply Integrity", "NATO Sourcing Standards", "Export Control"]
};

const regionsByGroup = ["Brussels", "London", "Washington", "Singapore", "Berlin", "Paris", "Abu Dhabi", "Geneva"];

function generateExpertNodes(): ExpertNode[] {
  const list: ExpertNode[] = [];
  
  // Center node placeholder (represented at FLS Hub, usually ID 0 or customized)
  // Let's generate 80 nodes surrounding the center (50, 50)
  for (let i = 1; i <= 80; i++) {
    const type = nodeTypes[i % 4];
    const experience = Math.floor(10 + (i * 7) % 25); // 10 to 35 years
    const region = regionsByGroup[i % regionsByGroup.length];
    
    // Distribute nodes in orbits around 50,50
    const orbit = 15 + (i % 3) * 12; // 3 orbit rings: 15, 27, 39
    const angle = (i * 17) % 360 * (Math.PI / 180);
    const x = 50 + orbit * Math.cos(angle);
    const y = 50 + orbit * Math.sin(angle);
    
    const code = `${type.slice(0, 3).toUpperCase()}-${100 + i}`;
    
    list.push({
      id: `node-${i}`,
      code,
      type,
      role: getRoleTitle(type, experience),
      region,
      experience,
      specialty: specialties[type],
      x,
      y
    });
  }
  return list;
}

function getRoleTitle(type: string, exp: number): string {
  if (type === "diplomat") {
    return exp > 25 ? "Former Ambassador to EU Council" : "Former Deputy Permanent Representative";
  } else if (type === "expert") {
    return exp > 25 ? "Former Director, DG Competition" : "Senior Legislative Counselor";
  } else if (type === "energy") {
    return exp > 25 ? "Ex-Chief Advisor on Sovereign Oil & Gas" : "Director of Strategic Grid Security";
  } else {
    return exp > 25 ? "Ex-National Security Council Officer" : "Defense Export Policy Specialist";
  }
}

export const EXPERT_NODES = generateExpertNodes();

export const BRIEFS: Brief[] = [
  {
    id: "brief-1",
    issueNum: "ISSUE #104",
    title: "Europe's Critical Minerals Strategy and the Atlantic Supply Security Accord",
    summary: "As global mining value-chains shift, this restricted brief maps internal EU Commission divisions dynamic on critical battery resource allocations and US-EU mineral partnership screening.",
    points: [
      "Assessment of critical raw materials sourcing corridors between Europe and North America.",
      "Regulatory friction points between the EU Deforestation Regulation & African mineral routes.",
      "Confidential risk scoring of lithium & cobalt processing dependecies in Baltic nodes."
    ],
    date: "May 2026",
    classification: "CONFIDENTIAL",
    category: "Critical Minerals & ESG"
  },
  {
    id: "brief-2",
    issueNum: "ISSUE #103",
    title: "The European Union Artificial Intelligence Accord: Post-Trilogue Enforcement Strategies",
    summary: "Deep-level operational breakdown of national executive alignments on enforcement mandates, dual-use sovereign criteria, and computational sandboxing parameters across three key capitals.",
    points: [
      "Tracking national competent authority guidelines for commercial foundation models.",
      "Anticipatory mapping of civil liability litigation targets regarding AI model training records.",
      "Divergent enforcement philosophies between French and German national digital regulators."
    ],
    date: "April 2026",
    classification: "RESTRICTED",
    category: "Digital Markets & AI"
  },
  {
    id: "brief-3",
    issueNum: "ISSUE #102",
    title: "North Sea Subsea Security Infrastructure: Sovereign Risk Audit and Investment Impacts",
    summary: "Analysing the newly designed legislative package on critical subsea pipelines and digital fiber interconnectors. Essential reading for asset operators and sovereign wealth portfolios.",
    points: [
      "New monitoring standards required of energy asset operators in international waters.",
      "Maritime radar telemetry data feeds sharing mandate under proposed directives.",
      "Risk assessment of strategic investment lockouts under extended public security provisions."
    ],
    date: "March 2026",
    classification: "PUBLIC BRIEF",
    category: "Critical Infrastructure"
  },
  {
    id: "brief-4",
    issueNum: "ISSUE #101",
    title: "FDI Screening Convergence: Transatlantic CFIUS Alignment & NS&I Enforcement Postures",
    summary: "Comprehensive assessment of critical infrastructure transaction veto statistics and structural changes in technology transaction clearance timelines.",
    points: [
      "Reviewing CFIUS definition extension for sensitive geographic zones near aerospace test centers.",
      "Analysis of UK National Security and Investment Act targeting semiconductor value chains.",
      "Early indicators of dual-use licensing blockades on emerging quantum networking prototypes."
    ],
    date: "January 2026",
    classification: "RESTRICTED",
    category: "FDI & Trade"
  }
];

export const SIGNALS: Signal[] = [
  {
    id: "sig-1",
    number: "SIGNAL 024",
    title: "The Politics Behind Europe's Critical Minerals Push",
    summary: "Underneath the CRM Act lies a fragile political battle over state aid and supply chain exceptions. Discerning the signal shows substantial sovereign friction.",
    date: "June 08, 2026",
    trend: "HIGH RISK",
    content: "Our monitoring of key Brussels working groups reveals a growing split between the European Commission and Germany regarding state subsidies for mineral processing. While Brussels calls for strict non-discrimination, Berlin is quietly establishing a sovereign raw materials protection reserve. In practice, this means multinational firms who align their supply-chains with local sovereign assets will secure fast-track approvals, while those operating outside the Atlantic security zone face regulatory processing delays under foreign subsidies controls."
  },
  {
    id: "sig-2",
    number: "SIGNAL 023",
    title: "UK National Security Act: Broadened Scrutiny on Quantum Investments",
    summary: "New guidance expanding the definition of absolute control in dual-use technologies will target early venture rounds.",
    date: "May 22, 2026",
    trend: "STABLE",
    content: "The Cabinet Office is finalizing updated secondary rules that lowers the reporting threshold for foreign-entity investments in quantum computing and advanced photonics to just 10% equity. This is a dramatic change from previous 15% thresholds. FLS has reviewed internal consultations suggesting that companies hoping to scale technology across Anglo-American defense programs must execute immediate structure scrubbing to prevent sovereign investment lockouts."
  },
  {
    id: "sig-3",
    number: "SIGNAL 022",
    title: "German Grid Strategy: Grid Interconnection Security Measures",
    summary: "A quiet consensus is building inside BNetzA mandating strict security clearance for foreign hardware in wind turbine power supplies.",
    date: "May 10, 2026",
    trend: "UPWARD",
    content: "An internal policy brief confirms that major maritime wind projects in northern Germany must prove secondary and tertiary component sourcing origins to maintain feed-in status. The requirement extends beyond blade production to SCADA telemetry control modules, setting up active procurement reorganizations for developers over the next 12-month period."
  },
  {
    id: "sig-4",
    number: "SIGNAL 021",
    title: "EU Corporate Sustainability Due Diligence Directive (CSDDD) Realignment",
    summary: "A legislative realignment in civil liability parameters changes legal standing requirements for public interest plaintiffs.",
    date: "April 15, 2026",
    trend: "IMPENDING",
    content: "Despite widespread media focus on high-level administrative fines, FLS analysis of national transposing files in Germany and France indicates that the real boardroom risk resides in revised litigation standing rules. These rules authorize localized NGOs to file direct class actions in domestic courts, transforming standard compliance audits into critical public relations and liability exposures."
  }
];

export const ENGAGEMENTS: Engagement[] = [
  {
    id: "eng-1",
    region: "European Jurisdictions",
    coords: { x: 48, y: 35 },
    scope: "Energy Transition Regulatory Strategy",
    duration: "18-Month Advisory",
    jurisdictions: 6,
    highlight: "Hydrogen Interconnection Alignment",
    summary: "Assisted an international European energy conglomerate to de-risk active capital allocations against sudden changes in green hydrogen subsidy rules by identifying early commission drafting alignments and facilitating localized sovereign consultations."
  },
  {
    id: "eng-2",
    region: "North America",
    coords: { x: 22, y: 38 },
    scope: "Critical Infrastructure Transaction Clearance",
    duration: "9-Month Fast-Track Advisory",
    jurisdictions: 2,
    highlight: "CFIUS & NS&I Pre-Clearance Navigation",
    summary: "De-risked a multi-billion dollar cross-border acquisition of lithium processing assets by managing sensitive government relations in Washington and Westminster concurrently, achieving unconditioned national security clearance in record time."
  },
  {
    id: "eng-3",
    region: "Sovereign Logistics & APAC Strategy",
    coords: { x: 74, y: 55 },
    scope: "Geo-Strategic Exposure Review",
    duration: "Ongoing Strategic Direct Mandate",
    jurisdictions: 4,
    highlight: "Maritime Trade Corridor Insulation",
    summary: "Advised an prominent APAC sovereign wealth fund regarding exposure of their European subsea digital investments, building non-lobbying advocacy networks with regional governments to ensure critical infrastructure protection status."
  }
];
