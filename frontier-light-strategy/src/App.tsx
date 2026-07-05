import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import Lenis from "lenis";
import { 
  ArrowUpRight, 
  Shield, 
  Globe, 
  Lock, 
  Unlock, 
  FileText, 
  Terminal as TerminalIcon, 
  Sliders, 
  Search, 
  Menu, 
  X, 
  Database, 
  Network, 
  Briefcase, 
  Radio, 
  Eye, 
  Settings, 
  Key, 
  ChevronRight, 
  Info, 
  Layers, 
  Download, 
  CheckCircle2, 
  MapPin,
  Check,
  AlertTriangle,
  Building,
  Users,
  ArrowLeft
} from "lucide-react";
import { CAPABILITIES, METHOD_STAGES, EXPERT_NODES, BRIEFS, SIGNALS, ENGAGEMENTS } from "./data";
import { Capability, Brief, Signal, ExpertNode, Engagement } from "./types";
import { LineReveal } from "./components/LineReveal";
import { SecondaryPages } from "./components/SecondaryPages";
import { StrategicMonolithAvatar } from "./components/StrategicMonolithAvatar";
import { FoundingVision } from "./components/FoundingVision";
import { RiverOfIntelligence } from "./components/RiverOfIntelligence";

export interface NetworkNode {
  id: string;
  code: string;
  cluster: "Diplomacy" | "Policy" | "Energy" | "Defense";
  shape: "circle" | "double-ring" | "hexagon" | "diamond";
  region: string;
  experience: string;
  specialty: string[];
  x: number;
  y: number;
}

const NETWORK_NODES: NetworkNode[] = [
  // Diplomacy (Cluster 1: Top-Right)
  { id: "dip-1", code: "DIP-904", cluster: "Diplomacy", shape: "circle", region: "Middle East", experience: "17 Years", specialty: ["Energy Security", "Cross-Border Negotiation", "State Liaison"], x: 440, y: 160 },
  { id: "dip-2", code: "DIP-112", cluster: "Diplomacy", shape: "circle", region: "Europe / G7", experience: "19 Years", specialty: ["Sovereign Debt Strategy", "Security Treaty Compliance", "Bilateral Mediation"], x: 490, y: 190 },
  { id: "dip-3", code: "DIP-408", cluster: "Diplomacy", shape: "circle", region: "East Asia", experience: "16 Years", specialty: ["Maritime Boundary Arbitration", "Trade Corridor Access", "Executive Liaison"], x: 420, y: 220 },
  { id: "dip-4", code: "DIP-713", cluster: "Diplomacy", shape: "circle", region: "North America", experience: "15 Years", specialty: ["Inter-Governmental Covenants", "Sanction Impact Analysis", "Consular Security"], x: 500, y: 130 },
  { id: "dip-5", code: "DIP-226", cluster: "Diplomacy", shape: "circle", region: "Middle East / OPEC", experience: "17 Years", specialty: ["Resource Nationalization Risk", "Cabinet-Level Intelligence", "Discreet Arbitration"], x: 380, y: 150 },
  { id: "dip-6", code: "DIP-502", cluster: "Diplomacy", shape: "circle", region: "Western Europe", experience: "19 Years", specialty: ["EU Council Negotiations", "Sovereign Trust Structures", "Cross-Border Retainers"], x: 450, y: 100 },
  { id: "dip-7", code: "DIP-334", cluster: "Diplomacy", shape: "circle", region: "Asia-Pacific", experience: "16 Years", specialty: ["ASEAN Maritime Accord Management", "Multilateral Trade Accords", "Strategic Neutrality"], x: 470, y: 250 },
  { id: "dip-8", code: "DIP-881", cluster: "Diplomacy", shape: "circle", region: "Central Asia", experience: "18 Years", specialty: ["Cross-Border Logistics", "Pipeline Corridor Negotiation", "Sovereign Buffer Policy"], x: 360, y: 200 },
  { id: "dip-9", code: "DIP-097", cluster: "Diplomacy", shape: "circle", region: "Sub-Saharan Africa", experience: "16 Years", specialty: ["Mineral Access Concessions", "State-Sponsored Venture Protection", "Local Ministerial Security"], x: 530, y: 220 },

  // Policy (Cluster 2: Top-Left)
  { id: "pol-1", code: "POL-084", cluster: "Policy", shape: "double-ring", region: "Europe", experience: "15 Years", specialty: ["Regulatory Affairs", "Trade Policy", "Political Risk Management"], x: 160, y: 180 },
  { id: "pol-2", code: "POL-721", cluster: "Policy", shape: "double-ring", region: "North America / FTC", experience: "16 Years", specialty: ["Antitrust Clearances", "Technology Export Restraints", "CFIUS Safe Harbors"], x: 210, y: 150 },
  { id: "pol-3", code: "POL-302", cluster: "Policy", shape: "double-ring", region: "United Kingdom", experience: "15 Years", specialty: ["NS&I Investment Audits", "Competition Markets Authority", "Regulatory Divergence"], x: 230, y: 220 },
  { id: "pol-4", code: "POL-994", cluster: "Policy", shape: "double-ring", region: "Brussels Core", experience: "17 Years", specialty: ["EU Commission Directives", "Digital Services Governance", "Sovereign Data Shielding"], x: 120, y: 140 },
  { id: "pol-5", code: "POL-552", cluster: "Policy", shape: "double-ring", region: "Asia-Pacific", experience: "15 Years", specialty: ["Bilateral Investment Treaties", "Cross-Border Tech Standards", "IP Sovereignty"], x: 140, y: 230 },
  { id: "pol-6", code: "POL-110", cluster: "Policy", shape: "double-ring", region: "G20 Secretariat", experience: "16 Years", specialty: ["Sovereign Compliance Audits", "Global Minimum Tax Controls", "Trade Dispute Settlement"], x: 180, y: 100 },
  { id: "pol-7", code: "POL-403", cluster: "Policy", shape: "double-ring", region: "Central Europe", experience: "15 Years", specialty: ["ESG Supply Chain Directives", "Foreign Subsidy Regulations", "Sovereign Immunity"], x: 100, y: 200 },
  { id: "pol-8", code: "POL-849", cluster: "Policy", shape: "double-ring", region: "Latin America / Mercosur", experience: "15 Years", specialty: ["Tariff Restructuring", "Sovereign Franchise Agreements", "Resource Protection Law"], x: 250, y: 120 },
  { id: "pol-9", code: "POL-271", cluster: "Policy", shape: "double-ring", region: "Transatlantic Area", experience: "16 Years", specialty: ["Data Protection Agreements", "Intellectual Trust Standards", "Dual-Use Technology Policy"], x: 80, y: 170 },

  // Energy (Cluster 3: Bottom-Left)
  { id: "eng-a1", code: "ENG-104", cluster: "Energy", shape: "hexagon", region: "North Sea", experience: "17 Years", specialty: ["Wind SCADA Operations", "Grid Interconnect Sovereignty", "Subsea Power Cables"], x: 160, y: 440 },
  { id: "eng-a2", code: "ENG-312", cluster: "Energy", shape: "hexagon", region: "Middle East", experience: "18 Years", specialty: ["LNG Export Terminal Defenses", "Hydrocarbon Sovereign Supply", "Strategic Green Reserves"], x: 110, y: 390 },
  { id: "eng-a3", code: "ENG-705", cluster: "Energy", shape: "hexagon", region: "East Asia", experience: "16 Years", specialty: ["Rare Earth Mineral Supply Routes", "Battery Gigafactory Vetting", "Nuclear Facility Risk"], x: 210, y: 410 },
  { id: "eng-a4", code: "ENG-990", cluster: "Energy", shape: "hexagon", region: "North America", experience: "16 Years", specialty: ["Critical Infrastructure Defense", "Power Grid SCADA Audits", "Hydrogen Rail Corridor"], x: 230, y: 360 },
  { id: "eng-a5", code: "ENG-443", cluster: "Energy", shape: "hexagon", region: "Western Balkans", experience: "15 Years", specialty: ["Pipeline Congestion Modeling", "Sovereign Energy Independence", "Gas Inflow Allocation"], x: 140, y: 340 },
  { id: "eng-a6", code: "ENG-612", cluster: "Energy", shape: "hexagon", region: "Nordics Area", experience: "18 Years", specialty: ["Hydropower Grid System Securing", "Arctic Mineral Exploitation Risk", "Offshore Wind Shielding"], x: 80, y: 420 },
  { id: "eng-a7", code: "ENG-508", cluster: "Energy", shape: "hexagon", region: "South America", experience: "15 Years", specialty: ["Lithium Extraction Security", "Sovereign Hydropower Concessions", "Grid Vulnerability Analysis"], x: 170, y: 490 },
  { id: "eng-a8", code: "ENG-829", cluster: "Energy", shape: "hexagon", region: "Mediterranean Sea", experience: "16 Years", specialty: ["Subsea Gas Pipeline Securing", "Maritime Exclusive Economic Zone", "Drilling License Auditing"], x: 250, y: 460 },
  { id: "eng-a9", code: "ENG-033", cluster: "Energy", shape: "hexagon", region: "Australia / APAC", experience: "15 Years", specialty: ["Critical Metals Security Alliance", "Coal Terminal Transition Risks", "Sovereign Grid Expansion"], x: 110, y: 470 },

  // Defense (Cluster 4: Bottom-Right)
  { id: "def-1", code: "DEF-051", cluster: "Defense", shape: "diamond", region: "Asia-Pacific", experience: "15 Years", specialty: ["Defense Procurement Integration", "Maritime Patrol Overlaps", "Tactical Warning Systems"], x: 440, y: 440 },
  { id: "def-2", code: "DEF-863", cluster: "Defense", shape: "diamond", region: "Middle East", experience: "19 Years", specialty: ["Sovereign Border Surveillance", "Air Defense Array Vetting", "Strategic Weapon Integration"], x: 490, y: 410 },
  { id: "def-3", code: "DEF-301", cluster: "Defense", shape: "diamond", region: "NATO Brussels", experience: "17 Years", specialty: ["Command & Control Redundancy", "Cross-Force Interoperability", "Defense Logistics Modeling"], x: 420, y: 360 },
  { id: "def-4", code: "DEF-772", cluster: "Defense", shape: "diamond", region: "North America / Pentagon", experience: "19 Years", specialty: ["Defense Production Act Vetting", "Space Assets Redundancy", "Hypersonic Threat Modeling"], x: 510, y: 470 },
  { id: "def-5", code: "DEF-551", cluster: "Defense", shape: "diamond", region: "United Kingdom / MOD", experience: "16 Years", specialty: ["Naval SCADA Cyber Defenses", "Strategic Quantum Sighting", "Military Logistics Vetting"], x: 380, y: 460 },
  { id: "def-6", code: "DEF-119", cluster: "Defense", shape: "diamond", region: "Eastern Europe", experience: "15 Years", specialty: ["Sovereign Resilience Planning", "Border Security Automation", "Joint-Force Doctrine Development"], x: 460, y: 490 },
  { id: "def-7", code: "DEF-912", cluster: "Defense", shape: "diamond", region: "Indo-Pacific Area", experience: "18 Years", specialty: ["Deep-Sea Surveillance Systems", "Submarine Corridor Vetting", "Sovereign Warning Satellites"], x: 360, y: 390 },
  { id: "def-8", code: "DEF-450", cluster: "Defense", shape: "diamond", region: "Nordics / Baltics", experience: "17 Years", specialty: ["Undersea Cable Early Warnings", "Autonomous Drone Interception", "Defense Intelligence Feed"], x: 530, y: 370 },
  { id: "def-9", code: "DEF-287", cluster: "Defense", shape: "diamond", region: "South-East Asia", experience: "16 Years", specialty: ["Strait Security Protocols", "Fighter Jet Supply Logistics", "Security Sector Reform Advisory"], x: 510, y: 330 },
];

export interface NetworkConnection {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  type: "trunk" | "radial" | "mesh" | "bridge";
}

const NETWORK_CONNECTIONS: NetworkConnection[] = (() => {
  const connections: NetworkConnection[] = [];
  
  // Trunks from FLS Core (300, 300) to cluster centers
  connections.push({ x1: 300, y1: 300, x2: 420, y2: 200, type: "trunk" });
  connections.push({ x1: 300, y1: 300, x2: 180, y2: 200, type: "trunk" });
  connections.push({ x1: 300, y1: 300, x2: 180, y2: 400, type: "trunk" });
  connections.push({ x1: 300, y1: 300, x2: 420, y2: 400, type: "trunk" });

  const groups = {
    "Diplomacy": { cx: 420, cy: 200 },
    "Policy": { cx: 180, cy: 200 },
    "Energy": { cx: 180, cy: 400 },
    "Defense": { cx: 420, cy: 400 }
  };

  // Connect each node to its respective cluster center
  NETWORK_NODES.forEach((node) => {
    const grj = groups[node.cluster];
    if (grj) {
      connections.push({ x1: grj.cx, y1: grj.cy, x2: node.x, y2: node.y, type: "radial" });
    }
  });

  // Interconnect nodes within clusters
  const clusters: ("Diplomacy" | "Policy" | "Energy" | "Defense")[] = ["Diplomacy", "Policy", "Energy", "Defense"];
  clusters.forEach((clName) => {
    const clNodes = NETWORK_NODES.filter(n => n.cluster === clName);
    for (let i = 0; i < clNodes.length; i++) {
      const nextNode = clNodes[(i + 1) % clNodes.length];
      connections.push({ x1: clNodes[i].x, y1: clNodes[i].y, x2: nextNode.x, y2: nextNode.y, type: "mesh" });
      
      if (i % 2 === 0) {
        const altNode = clNodes[(i + 3) % clNodes.length];
        connections.push({ x1: clNodes[i].x, y1: clNodes[i].y, x2: altNode.x, y2: altNode.y, type: "mesh" });
      }
    }
  });

  // Cross-cluster bridge connections to show absolute knowledge transfer
  connections.push({ x1: 440, y1: 160, x2: 230, y2: 220, type: "bridge" }); // Dip 1 to Pol 3
  connections.push({ x1: 210, y1: 410, x2: 230, y2: 360, type: "bridge" }); // Energy 3 to Energy 4
  connections.push({ x1: 380, y1: 460, x2: 170, y2: 490, type: "bridge" }); // Def 5 to Energy 7
  connections.push({ x1: 420, y1: 360, x2: 420, y2: 220, type: "bridge" }); // Def 3 to Dip 3

  return connections;
})();

function generateOrganicContour(cx: number, cy: number, r: number, seed: number) {
  const points = [];
  const steps = 90;
  for (let i = 0; i <= steps; i++) {
    const angle = (i * 2 * Math.PI) / steps;
    const wave1 = Math.sin(angle * 3 + seed) * (r * 0.12);
    const wave2 = Math.cos(angle * 2 - seed * 1.5) * (r * 0.08);
    const wave3 = Math.sin(angle * 5 + seed * 2) * (r * 0.04);
    const currentRadius = r + wave1 + wave2 + wave3;
    const x = cx + currentRadius * Math.cos(angle);
    const y = cy + currentRadius * Math.sin(angle);
    points.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return points.join(' ') + ' Z';
}

const alexanderReedImg = "/src/assets/images/alexander_reed_portrait_1781610509114.jpg";
const claireBeaumontImg = "/src/assets/images/claire_beaumont_portrait_1781610521046.jpg";
const danielMercerImg = "/src/assets/images/daniel_mercer_portrait_1781610533973.jpg";
const faridAlMansouriImg = "/src/assets/images/farid_al_mansouri_portrait_1781610549159.jpg";
const katherineWuImg = "/src/assets/images/katherine_wu_portrait_1781610561735.jpg";
const michaelHarringtonImg = "/src/assets/images/michael_harrington_portrait_1781610574485.jpg";

export const ADVISORS = [
  {
    id: "01",
    name: "Alexander R.",
    role: "Chairman",
    location: "London",
    coordinates: "51.5074° N, 0.1278° W",
    bio: "Former Managing Director at a global advisory and risk consulting firm. 25+ years advising multinational corporations, financial institutions and investment groups on geopolitical risk and international expansion.",
    expertise: ["Geopolitical Risk", "Board Advisory", "International Strategy"],
    image: alexanderReedImg,
  },
  {
    id: "02",
    name: "Claire B.",
    role: "Managing Partner",
    location: "Brussels",
    coordinates: "50.8503° N, 4.3517° E",
    bio: "Former public policy advisor with extensive experience across European institutions and regulatory environments.",
    expertise: ["Public Policy", "Trade Strategy", "Government Relations"],
    image: claireBeaumontImg,
  },
  {
    id: "03",
    name: "Daniel M.",
    role: "Chief Strategy Officer",
    location: "Singapore",
    coordinates: "1.3521° N, 103.8198° E",
    bio: "Strategy executive focused on Asia-Pacific growth, market entry and cross-border expansion.",
    expertise: ["Corporate Strategy", "Market Entry", "Strategic Partnerships"],
    image: danielMercerImg,
  },
  {
    id: "04",
    name: "Dr. Farid A.",
    role: "Senior Advisor, Energy & Infrastructure",
    location: "Dubai",
    coordinates: "25.2048° N, 55.2708° E",
    bio: "Energy economist and infrastructure strategist with deep expertise across Gulf markets.",
    expertise: ["Energy Strategy", "Infrastructure Development", "Industrial Policy"],
    image: faridAlMansouriImg,
  },
  {
    id: "05",
    name: "Katherine W.",
    role: "Director, Geopolitical Intelligence",
    location: "Hong Kong",
    coordinates: "22.3193° N, 114.1694° E",
    bio: "Research and intelligence specialist focused on geopolitical developments and regional risk analysis.",
    expertise: ["Geopolitical Intelligence", "Supply Chain Risk", "Strategic Research"],
    image: katherineWuImg,
  },
  {
    id: "06",
    name: "Michael H.",
    role: "Senior Advisor, Defense & Security",
    location: "New York",
    coordinates: "40.7128° N, 74.0060° W",
    bio: "Defense and security advisor supporting organizations in resilience, preparedness and strategic risk management.",
    expertise: ["Defense Strategy", "Security Risk", "Operational Resilience"],
    image: michaelHarringtonImg,
  }
];

export const advisorsCitiesList = ["London", "Brussels", "Singapore", "Dubai", "Hong Kong", "New York"];

export default function App() {
  // Active page sub-page routing state
  const [activePage, setActivePage] = useState<"home" | "leadership">("home");

  // Manage hash router
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === "#leadership") {
        setActivePage("leadership");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setActivePage("home");
        if (hash && hash !== "#" && hash !== "#hero") {
          setTimeout(() => {
            const element = document.querySelector(hash);
            if (element) {
              element.scrollIntoView({ behavior: "smooth" });
            }
          }, 150);
        }
      }
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Executive Light Beams scroll-responsive values
  const { scrollY } = useScroll();
  const beamY1 = useTransform(scrollY, [0, 1000], [0, -100]);
  const beamY2 = useTransform(scrollY, [0, 1000], [0, 50]);
  const beamY3 = useTransform(scrollY, [0, 1000], [0, -120]);
  const hazeY = useTransform(scrollY, [0, 1000], [0, -30]);

  // Mobile menu
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Engagement secondary page state
  const [engagementOpen, setEngagementOpen] = useState(false);
  const [engagementTab, setEngagementTab] = useState<"client" | "associate">("client");

  // Initialize Lenis premium smooth scrolling
  useEffect(() => {
    // Heavy, luxurious, and highly controlled smooth scroll
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => 1 - Math.pow(1 - t, 4), // easeOutQuart: elegant, starts solid, slows down heavily & confidently
      infinite: false,
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.85, // Precise multiplier to avoid overshooting
      touchMultiplier: 1.2,
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Add Lenis classes to HTML to style correctly
    document.documentElement.classList.add("lenis", "lenis-smooth");

    return () => {
      lenis.destroy();
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("lenis", "lenis-smooth");
    };
  }, []);
  
  // Interactive Capabilities active index
  const [activeCapId, setActiveCapId] = useState<string>("intel");
  
  // Interactive Timeline step
  const [activeTimelineStep, setActiveTimelineStep] = useState(0);
  
  // Regional Strategic Coverage state
  const [selectedRegion, setSelectedRegion] = useState<string>("london");

  // Expert Network states
  const [hoveredNetworkNode, setHoveredNetworkNode] = useState<any>(null);
  const [hudActiveSignal, setHudActiveSignal] = useState<string | null>(null);
  
  // Bottom metrics count-up states
  const [metricsStarted, setMetricsStarted] = useState(false);
  const [expertsCount, setExpertsCount] = useState(0);
  const [countriesCount, setCountriesCount] = useState(0);
  const [domainsCount, setDomainsCount] = useState(0);
  const [experienceCount, setExperienceCount] = useState(0);

  // Brief dossiers opening transition
  const [activeBriefId, setActiveBriefId] = useState<string | null>(null);
  
  // Case Study / selected engagements state
  const [activeCaseId, setActiveCaseId] = useState<string>("eng-1");

  // Executive Leadership Showcase idx
  const [activeAdvisorIdx, setActiveAdvisorIdx] = useState(0);

  // Auto-rolling rotation of executive dossiers every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveAdvisorIdx((prev) => (prev + 1) % ADVISORS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [activeAdvisorIdx]);

  // Custom greeting terminal on landing page
  const [greetingInput, setGreetingInput] = useState("");
  const [greetingActive, setGreetingActive] = useState(false);
  const [greetingTermOutput, setGreetingTermOutput] = useState<string | null>(null);

  // Premium vertical process timeline state and ref
  const timelineContainerRef = useRef<HTMLDivElement>(null);
  const [timelineProgress, setTimelineProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!timelineContainerRef.current) return;
      const rect = timelineContainerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      // We measure how far through the viewport center the container has scrolled.
      const triggerPoint = viewportHeight * 0.5;
      const totalHeight = rect.height || 1;
      
      // Calculate scroll progress from 0 to 1 based on center trigger line
      let progress = (triggerPoint - rect.top) / (totalHeight - 150);
      progress = Math.min(Math.max(progress, 0), 1);
      
      setTimelineProgress(progress);

      // Determine active steps sequentially based on segments
      let step = 0;
      if (progress >= 0.75) {
        step = 3;
      } else if (progress >= 0.50) {
        step = 2;
      } else if (progress >= 0.25) {
        step = 1;
      } else {
        step = 0;
      }
      
      setActiveTimelineStep(step);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Trigger initial execution
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Bottom metrics Smooth Count-Up Engine
  useEffect(() => {
    if (!metricsStarted) return;
    
    const start = performance.now();
    const duration = 2000; // 2 seconds
    
    const animateCount = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      
      // Smooth easeOutQuad easing
      const easeProgress = progress * (2 - progress);
      
      setExpertsCount(Math.floor(easeProgress * 100));
      setCountriesCount(Math.floor(easeProgress * 25));
      setDomainsCount(Math.floor(easeProgress * 4));
      setExperienceCount(Math.floor(easeProgress * 15));
      
      if (progress < 1) {
        requestAnimationFrame(animateCount);
      }
    };
    
    requestAnimationFrame(animateCount);
  }, [metricsStarted]);

  // Strategic Intelligence Signal Broadcast cycle (repeating 15-20s interval)
  useEffect(() => {
    const messages = [
      "Strategic Insight Generated",
      "Regional Intelligence Updated",
      "Cross-Border Risk Assessment"
    ];
    
    const triggerSignal = () => {
      const randomMsg = messages[Math.floor(Math.random() * messages.length)];
      setHudActiveSignal(randomMsg);
      // Display for exactly 1.5 seconds under protocols
      setTimeout(() => {
        setHudActiveSignal(null);
      }, 1500);
    };

    // Initial cue after 6 seconds to draw early engagement
    const firstCue = setTimeout(triggerSignal, 6000);

    // Dynamic rotation cycle every 17.5 seconds
    const interval = setInterval(triggerSignal, 17500);
    
    return () => {
      clearTimeout(firstCue);
      clearInterval(interval);
    };
  }, []);

  // City coverage orbital rotation driver (complete orbit every 60 seconds)
  const [coverageOrbitAngle, setCoverageOrbitAngle] = useState(0);

  useEffect(() => {
    let frameId: number;
    let lastTime = performance.now();
    
    const tick = (now: number) => {
      const delta = now - lastTime;
      // 360 degrees in 60000ms is 0.006 degrees per ms
      setCoverageOrbitAngle(prev => (prev + delta * 0.006) % 360);
      lastTime = now;
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  // Premium Strategic Coverage Areas dataset
  const coverageCities = [
    {
      id: "london",
      name: "London",
      role: "Global Advisory & Sovereign Wealth Hub",
      focus: "Deciphering national infrastructure policies and transatlantic financial directives.",
      coordinates: "51.5074° N, 0.1278° W",
      highlights: [
        "Sovereign Capital Defense",
        "NS&I Infrastructure Audits",
        "Transatlantic Joint-Venture Screening"
      ]
    },
    {
      id: "brussels",
      name: "Brussels",
      role: "EU Regulatory Compliance Core",
      focus: "Tracking European Commission directives, competition policy, and energy transition mandates.",
      coordinates: "50.8503° N, 4.3517° E",
      highlights: [
        "EU Antitrust & Merger Clearance",
        "Carbon Border Adjustment Modeling",
        "Sovereign Security Exemptions"
      ]
    },
    {
      id: "dubai",
      name: "Dubai",
      role: "Sovereign Resource & Capital Corridor",
      focus: "Bridging East-West private family networks and state-sponsored infrastructure investments.",
      coordinates: "25.2048° N, 55.2708° E",
      highlights: [
        "Capital Flow Intermediation",
        "Geopolitical Risk Buffering",
        "Global Maritime Route Advisory"
      ]
    },
    {
      id: "singapore",
      name: "Singapore",
      role: "Asia-Pacific Strategic Hub",
      focus: "Securing critical supply chain routes and private corporate expansion corridors.",
      coordinates: "1.3521° N, 103.8198° E",
      highlights: [
        "Market Expansion",
        "Growth Strategy",
        "Capital Advisory"
      ]
    },
    {
      id: "hongkong",
      name: "Hong Kong",
      role: "APAC Capital Flow Guardrail",
      focus: "Monitoring cross-border regulatory integration and offshore financial security.",
      coordinates: "22.3193° N, 114.1694° E",
      highlights: [
        "Capital Flow Security",
        "Institutional Asset Safety",
        "East-Asian Legislative Outlooks"
      ]
    },
    {
      id: "newyork",
      name: "New York",
      role: "Sovereign Finance & Systemic Risk Shielding",
      focus: "Guiding institutional asset protection and cross-border CFIUS foreign investment filings.",
      coordinates: "40.7128° N, 74.0060° W",
      highlights: [
        "Wall Street Policy Integration",
        "Securities & Market Shielding",
        "Detailed Foreign Investment Audits"
      ]
    }
  ];

  return (
    <div className="relative min-h-screen bg-space-deep text-slate-100 font-sans selection:bg-gold-dark selection:text-white overflow-x-hidden">
      {/* Noise Overlay */}
      <div className="noise-overlay" />
      
      {/* Scanline Background effect */}
      <div className="fixed inset-0 pointer-events-none z-40 h-screen w-full bg-linear-to-b from-transparent via-gold/1 to-transparent opacity-90 animate-scanline" />

      {/* PREMIUM HEADER NAVIGATION */}
      <header className="fixed top-6 left-0 w-full z-40 transition-all duration-300 px-4 md:px-8">
        <div className="max-w-7xl mx-auto glass-panel border border-gold/15 rounded-md px-6 py-4 flex items-center justify-between">
          <a href="#hero" onClick={() => { if (activePage !== "home") window.location.hash = ""; }} className="flex items-center space-x-4 group">
            {/* The Luxury Corporate SVG Logo */}
            <div className="relative w-10 h-10 flex items-center justify-center bg-transparent group-hover:scale-105 transition-transform duration-300">
              <svg className="w-full h-full text-[#c5a880] filter drop-shadow-[0_0_4px_rgba(197,168,128,0.25)]" viewBox="0 0 100 100" fill="currentColor">
                {/* Left Tower */}
                <path d="M 18,79.5 Q 33,79.5 35,78 L 35,20 L 47.5,12 L 47.5,33 L 42.5,33 L 42.5,79.5 Z" />
                {/* Right Tower */}
                <path d="M 82,79.5 Q 67,79.5 65,78 L 65,20 L 52.5,12 L 52.5,33 L 57.5,33 L 57.5,79.5 Z" />
                {/* Center Column with Cap */}
                <path d="M 48.5,79.5 L 51.5,79.5 L 51.5,42 L 53.5,42 L 53.5,37 L 50,31 L 46.5,37 L 46.5,42 L 48.5,42 Z" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-medium text-sm md:text-[15px] tracking-[0.18em] text-slate-100 group-hover:text-gold transition-colors duration-300">
                FRONTIER LIGHT
              </span>
              <div className="flex items-center space-x-1.5 text-[8.5px] tracking-[0.28em] text-[#c5a880] uppercase font-mono mt-0.5">
                <span className="h-[1px] w-2.5 bg-[#c5a880]/30"></span>
                <span>STRATEGY</span>
                <span className="h-[1px] w-2.5 bg-[#c5a880]/30"></span>
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8 text-xs font-mono tracking-widest">
            <a 
              href="#capabilities" 
              className={`transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:bg-gold hover:after:w-full after:transition-all ${
                activePage === "home" ? "text-slate-300 hover:text-gold after:w-0" : "text-slate-500 hover:text-slate-300 after:w-0"
              }`}
            >
              SERVICES
            </a>
            <a 
              href="#methodology" 
              className={`transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:bg-gold hover:after:w-full after:transition-all ${
                activePage === "home" ? "text-slate-300 hover:text-gold after:w-0" : "text-slate-500 hover:text-slate-300 after:w-0"
              }`}
            >
              FRONTIER METHOD
            </a>
            <a 
              href="#network" 
              className={`transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:bg-gold hover:after:w-full after:transition-all ${
                activePage === "home" ? "text-slate-300 hover:text-gold after:w-0" : "text-slate-500 hover:text-slate-300 after:w-0"
              }`}
            >
              EXPERT MAP
            </a>
            <a 
              href="#coverage" 
              className={`transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:bg-gold hover:after:w-full after:transition-all ${
                activePage === "home" ? "text-slate-300 hover:text-gold after:w-0" : "text-slate-500 hover:text-slate-300 after:w-0"
              }`}
            >
              REGIONS
            </a>
            <a 
              href="#leadership" 
              className={`transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:bg-gold hover:after:w-full after:transition-all ${
                activePage === "leadership" ? "text-gold after:w-full" : "text-slate-300 hover:text-gold after:w-0"
              }`}
            >
              LEADERSHIP
            </a>
            <a 
              href="#brief" 
              className={`transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:bg-gold hover:after:w-full after:transition-all ${
                activePage === "home" ? "text-slate-300 hover:text-gold after:w-0" : "text-slate-500 hover:text-slate-300 after:w-0"
              }`}
            >
              PUBLICATIONS
            </a>
          </nav>

          <div className="flex items-center space-x-4">
            <a href="#contact" className="hidden lg:inline-flex px-4 py-2 text-xs font-mono tracking-widest text-space-deep bg-gold rounded-xs font-medium hover:bg-gold-light transition-all shadow-[0_0_15px_rgba(197,168,128,0.3)]">
              ENGAGE FIRM
            </a>

            {/* Mobile menu button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 text-slate-300 hover:text-gold transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU PORTAL */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-[88px] mx-4 z-40 lg:hidden glass-panel border border-gold/20 rounded-md p-6 max-h-[calc(100vh-120px)] overflow-y-auto"
          >
            <div className="flex flex-col space-y-6 text-sm font-mono tracking-widest py-4">
              <a 
                href="#capabilities" 
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-gold text-slate-200 border-b border-slate-800/60 pb-2"
              >
                SERVICES
              </a>
              <a 
                href="#methodology" 
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-gold text-slate-200 border-b border-slate-800/60 pb-2"
              >
                THE FRONTIER METHOD
              </a>
              <a 
                href="#network" 
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-gold text-slate-200 border-b border-slate-800/60 pb-2"
              >
                CLASSIFIED EXPERT MAP
              </a>
              <a 
                href="#coverage" 
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-gold text-slate-200 border-b border-slate-800/60 pb-2"
              >
                STRATEGIC GEOGRAPHIES
              </a>
              <a 
                href="#leadership" 
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-gold text-slate-200 border-b border-slate-800/60 pb-2"
              >
                SENIOR ADVISORS
              </a>
              <a 
                href="#brief" 
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-gold text-slate-200 border-b border-slate-800/60 pb-2"
              >
                INTEL BRIEFS
              </a>
              <a 
                href="#contact" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-center py-3 bg-gold text-space-deep font-bold rounded-sm mt-4 shadow-[0_0_12px_rgba(197,168,128,0.2)]"
              >
                INITIATE COUNSEL
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {activePage === "home" ? (
        <>
          {/* 1. HERO SECTION (INTUITIVE LANDING PATH WITH EXECUTIVE LIGHT BEAMS) */}
          <section id="hero" className="relative min-h-screen pt-32 flex flex-col justify-between overflow-hidden px-4 md:px-8 bg-[#050505] z-10 animate-fade-in">
        {/* Layered Abstract Flowing "River of Intelligence" Background (Canvas-driven) */}
        <RiverOfIntelligence />

        {/* Hero Central Content */}
        <div className="relative z-10 max-w-5xl mx-auto w-full pt-16 flex-1 flex flex-col justify-center text-center items-center">
          
          {/* Classy Pill Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="glass-pill border border-gold/20 flex items-center space-x-2 px-4 py-1.5 rounded-full text-xs font-mono tracking-widest uppercase mb-8"
          >
            <Shield className="w-3 h-3 text-gold animate-pulse text-gold" />
            <span>TRANSATLANTIC GEO-INTELLIGENCE CELL</span>
          </motion.div>

          {/* Majestic Typography Title */}
          <motion.h1 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-serif font-light text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight text-white max-w-4xl leading-[1.1] mb-6"
          >
            Understanding Decisions <br className="hidden sm:inline" />
            <span className="font-serif italic text-gold font-normal">Before They Become Policy.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-sans text-sm sm:text-base md:text-lg text-slate-400 font-light max-w-2xl leading-relaxed tracking-wide mb-12"
          >
            Strategic Intelligence, Government Affairs and Geopolitical Advisory across Europe and the Atlantic Community. Independent decision security for sovereign markets.
          </motion.p>

          {/* Interactive Welcome Portal Interface */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="w-full max-w-2xl glass-panel p-6 rounded border border-gold/25 shadow-[0_12px_45px_rgba(0,0,0,0.65)] brutal-border mb-12"
            id="header-entry-portal"
          >
            <div className="flex items-center justify-between border-b border-gold/15 pb-3 mb-5 text-left">
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-gold" />
                <span className="font-mono text-[10px] tracking-widest text-[#c5a880] uppercase font-bold">FRONTIE LIGHT SECURE PORTAL</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="font-mono text-[8px] text-slate-500 tracking-wider">SECURE ENCRYPTED ACTIVE</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Client Enquiry Entrance */}
              <button 
                onClick={() => { setEngagementTab("client"); setEngagementOpen(true); }}
                className="group relative text-left p-5 border border-gold/15 bg-[#050a14]/60 hover:bg-gold/5 hover:border-gold/55 rounded transition-all duration-300 focus:outline-hidden overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-16 h-16 bg-gold/5 blur-xl group-hover:bg-gold/10 transition-all rounded-full pointer-events-none" />
                <div className="flex items-start space-x-3">
                  <Building className="w-5 h-5 text-gold mt-0.5 group-hover:scale-110 transition-transform" />
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] text-slate-500 tracking-wider block uppercase font-bold">PORTAL CELL A</span>
                    <h3 className="font-serif italic font-normal text-white text-[21px] group-hover:text-gold transition-colors">I am seeking advisory support</h3>
                    <div className="pt-3 flex items-center space-x-1 text-gold text-[10px] font-mono tracking-widest uppercase">
                      <span>[ CLIENT ENQUIRY ]</span>
                      <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </button>

              {/* Associate Entrance */}
              <button 
                onClick={() => { setEngagementTab("associate"); setEngagementOpen(true); }}
                className="group relative text-left p-5 border border-gold/15 bg-[#050a14]/60 hover:bg-gold/5 hover:border-gold/55 rounded transition-all duration-300 focus:outline-hidden overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-16 h-16 bg-gold/5 blur-xl group-hover:bg-gold/10 transition-all rounded-full pointer-events-none" />
                <div className="flex items-start space-x-3">
                  <Users className="w-5 h-5 text-[#f3e5be] mt-0.5 group-hover:scale-110 transition-transform" />
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] text-slate-500 tracking-wider block uppercase font-bold">PORTAL CELL B</span>
                    <h3 className="font-serif italic font-normal text-white text-[21px] group-hover:text-gold transition-colors">I am interested in joining the network</h3>
                    <div className="pt-3 flex items-center space-x-1 text-[#c5a880] text-[10px] tracking-widest uppercase font-mono mt-0.5">
                      <span>[ ASSOCIATE APPLICATION ]</span>
                      <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </button>
            </div>
          </motion.div>

          {/* Quick Stats Banner / Scroll indicator */}
          <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-12 text-xs font-mono tracking-widest text-[#c5a880]/90">
            <div className="flex items-center gap-2">
              <span className="text-white font-bold text-sm">100%</span>
              <span className="text-slate-500">EURO-ATLANTIC OUTLOOK</span>
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-gold/30 hidden sm:block"></div>
            <div className="flex items-center gap-2">
              <span className="text-white font-bold text-sm">£15B+</span>
              <span className="text-slate-500">DE-RISKED CAPITAL</span>
            </div>
          </div>
        </div>

        {/* Footer Coordinate marker */}
        <div className="relative z-10 w-full max-w-7xl mx-auto py-6 border-t border-gold/5 flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono tracking-widest text-slate-500 text-center gap-3">
          <a href="#capabilities" className="text-gold/60 hover:text-gold transition-colors flex items-center gap-1">
            EXPLORE CAPABILITIES <ChevronRight className="w-3 h-3" />
          </a>
          <span>TIMESTAMP: {new Date().toISOString().slice(0, 10)} UTC</span>
        </div>
      </section>

      {/* 2. CAPABILITIES (TACTILE BRUTALISM GLASS CARDS MODULAR INTERACTIVE) */}
      <section id="capabilities" className="relative py-28 border-t border-gold/10 intel-grid px-4 md:px-8">
        <div className="max-w-7xl mx-auto relative z-10">
          <LineReveal className="mb-16" />
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="font-mono text-xs tracking-widest text-gold uppercase block mb-3">// DECISION INTEL SECTOR</span>
              <h2 className="font-serif font-light text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
                Our Strategic <span className="font-serif italic text-gold font-normal">Capabilities</span>
              </h2>
            </div>
            <p className="font-sans text-sm text-slate-400 font-light max-w-md leading-relaxed tracking-wide">
              FLS operates at the fragile boundaries of politics and private sector growth. We construct defensive risk environments for elite global partners.
            </p>
          </div>

          {/* Capabilities Horizontal Grid Selector */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left selector menu */}
            <div className="lg:col-span-5 flex flex-col space-y-4">
              {CAPABILITIES.map((cap) => {
                const isActive = activeCapId === cap.id;
                return (
                  <button
                    key={cap.id}
                    onClick={() => setActiveCapId(cap.id)}
                    className={`text-left p-6 transition-all duration-300 rounded-md border focus:outline-hidden ${
                      isActive 
                        ? "glass-panel border-gold/45 shadow-[0_4px_20px_rgba(197,168,128,0.1)] translate-x-1" 
                        : "bg-space-panel/40 border-slate-900 hover:border-gold/20 hover:bg-space-accent/30"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span className="font-mono text-[10px] text-gold/60 tracking-wider block mb-1">
                          METRIC PROFILE // {cap.metric}
                        </span>
                        <h3 className={`font-display font-medium text-lg leading-tight transition-colors ${
                          isActive ? "text-gold" : "text-slate-200"
                        }`}>
                          {cap.title}
                        </h3>
                        <p className="text-xs text-slate-400 font-light mt-1.5 line-clamp-1">{cap.subtitle}</p>
                      </div>
                      <div className={`p-1.5 rounded-full transition-colors ${
                        isActive ? "bg-gold/15 text-gold" : "bg-slate-800/20 text-slate-600"
                      }`}>
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Display detail panel */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {CAPABILITIES.map((cap) => {
                  if (cap.id !== activeCapId) return null;
                  return (
                    <motion.div
                      key={cap.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.4 }}
                      className="glass-panel border-gold/20 p-8 rounded-lg min-h-[420px] flex flex-col justify-between relative overflow-hidden brutal-border"
                    >
                      {/* Decorative internal scanline backdrops */}
                      <div className="absolute top-0 right-0 w-44 h-44 opacity-5 pointer-events-none">
                        <svg viewBox="0 0 100 100" className="w-full h-full stroke-gold" fill="none">
                          <path d={cap.bgSymbol} strokeWidth="1" />
                        </svg>
                      </div>

                      <div>
                        {/* Section Header */}
                        <div className="flex justify-between items-start border-b border-gold/10 pb-4 mb-6">
                          <div>
                            <span className="font-mono text-xs text-gold capitalize tracking-widest">// DETAILED PRACTICE DIRECTIVE</span>
                            <h3 className="font-serif font-light text-2xl sm:text-3xl text-white mt-1">{cap.title}</h3>
                          </div>
                          
                          {/* Circle telemetry */}
                          <div className="text-right font-mono">
                            <span className="text-lg font-bold text-gold tracking-tight">{cap.metric}</span>
                            <span className="block text-[8px] text-slate-500 uppercase tracking-widest">{cap.metricLabel}</span>
                          </div>
                        </div>

                        {/* Subtitle */}
                        <p className="font-display font-medium text-slate-300 text-sm tracking-wide mb-4">
                          {cap.subtitle}
                        </p>

                        {/* Description */}
                        <p className="font-sans text-slate-400 text-xs sm:text-sm font-light leading-relaxed tracking-wide mb-6">
                          {cap.description}
                        </p>

                        {/* Bullets */}
                        <div className="space-y-3.5">
                          <span className="font-mono text-[9px] text-slate-500 tracking-widest uppercase block mb-1">STRATEGIC FOCUS DOMAINS:</span>
                          {cap.details.map((detail, idx) => (
                            <div key={idx} className="flex items-start space-x-3 text-xs text-slate-300 font-light">
                              <span className="mt-1 w-1.5 h-1.5 bg-gold rounded-full flex-shrink-0 animate-pulse" />
                              <span>{detail}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Bottom disclaimer */}
                      <div className="mt-8 border-t border-slate-900/60 pt-4 flex justify-between items-center text-[10px] font-mono text-slate-500 tracking-wider">
                        <span>FLS REGULATION CODE: SEC-T13</span>
                        <span>RESTRICTED INQUIRY ADVISED</span>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

          </div>

        </div>
      </section>

      {/* 3. THE FRONTIER METHOD (PREMIUM VERTICAL TIMELINE WITH FILL PROGRESS) */}
      <section id="methodology" className="relative py-28 border-t border-gold/10 bg-space-panel/30 px-4 md:px-8">
        
        {/* Connection node background animation */}
        <div className="absolute inset-0 opacity-5 pointer-events-none overflow-hidden">
          <svg className="w-full h-full" viewBox="0 0 1200 800" fill="none">
            <g className="animate-pulse" style={{ animationDuration: "12s" }}>
              <path d="M 100 200 L 400 400 L 800 200 L 1100 500" stroke="#c5a880" strokeWidth="1" />
              <path d="M 200 600 L 600 300 L 1000 600" stroke="#f3e5be" strokeWidth="0.8" />
              <circle cx="400" cy="400" r="10" fill="#c5a880" fillOpacity="0.2" />
              <circle cx="800" cy="200" r="15" fill="#f3e5be" fillOpacity="0.1" />
            </g>
          </svg>
        </div>

         <div className="max-w-7xl mx-auto relative z-10">
          <LineReveal className="mb-16" />
          
          <div className="mb-20 text-center max-w-3xl mx-auto">
            <span className="font-mono text-xs tracking-widest text-gold uppercase block mb-3">// WORKFLOW PROTOCOL</span>
            <h2 className="font-serif font-light text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight">
              The <span className="font-serif italic text-gold font-normal">Frontier Method</span>
            </h2>
            <p className="font-sans text-sm text-slate-400 font-light mt-4 leading-relaxed tracking-wide">
              We operate across structured stages of intelligence collection, stakeholder engagement, and compliance de-risking over 18 to 36-month strategic frameworks.
            </p>
          </div>

          {/* Interactive Timeline Core Container */}
          <div ref={timelineContainerRef} className="relative mt-12 max-w-5xl mx-auto">
            
            {/* Background trace line - centered on desktop, left-aligned on mobile */}
            <div className="absolute left-[24px] md:left-1/2 top-4 bottom-4 w-[1px] bg-slate-800/80 -translate-x-1/2 z-0" />

            {/* Premium gradual scroll-fill line - centered on desktop, left-aligned on mobile */}
            <div 
              className="absolute left-[24px] md:left-1/2 top-4 w-[2px] bg-gradient-to-b from-amber-500 via-[#c5a880] to-amber-200 -translate-x-1/2 origin-top transition-all duration-300 ease-out z-0" 
              style={{ 
                height: `${timelineProgress * 100}%`,
                maxHeight: "calc(100% - 8px)"
              }} 
            />

            <div className="space-y-12 md:space-y-16">
              {METHOD_STAGES.map((stage, idx) => {
                const isActive = activeTimelineStep === idx;
                const isCompleted = activeTimelineStep > idx;

                const leftContent = (
                  <div className={`w-full flex flex-col ${idx % 2 === 0 ? "md:items-end md:text-right md:pr-12" : "md:items-start md:text-left md:pl-12"}`}>
                    <span className="font-mono text-[10px] text-gold/60 tracking-widest uppercase block mb-1">
                      {stage.phase} // STEP {idx + 1}
                    </span>
                    <span className="font-mono text-[9px] text-slate-500 block mb-2">{stage.duration}</span>
                    <h3 className={`font-serif font-light text-xl tracking-tight transition-all duration-500 ${isActive ? "text-gold" : "text-slate-300"}`}>
                      {stage.name}
                    </h3>
                  </div>
                );

                const rightContent = (
                  <div className={`w-full ${idx % 2 === 0 ? "md:pl-12" : "md:pr-12"}`}>
                    <div className={`p-6 rounded-md border transition-all duration-500 relative overflow-hidden ${
                      isActive 
                        ? "glass-panel border-gold/30 shadow-[0_4px_25px_rgba(197,168,128,0.12)] bg-[#0c1424]/90" 
                        : "bg-[#060a12]/60 border-slate-900/80 opacity-60 hover:opacity-90 hover:border-slate-800"
                    }`}>
                      {isActive && (
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 blur-2xl rounded-full pointer-events-none" />
                      )}
                      
                      <p className="font-sans text-xs text-slate-400 font-light leading-relaxed tracking-wide mb-4">
                        {stage.description}
                      </p>

                      {/* Stage requirements bullets */}
                      <div className="space-y-2">
                        {stage.points.map((p, pIdx) => (
                          <div key={pIdx} className="flex items-start space-x-2.5 text-[11px] text-slate-300 font-light">
                            <Check className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${isActive ? "text-gold" : "text-slate-500"}`} />
                            <span>{p}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );

                return (
                  <div key={idx} className="relative flex flex-col md:grid md:grid-cols-11 md:gap-0 items-center justify-center">
                    
                    {/* On Mobile: Absolute indicator circle positioned on left axis */}
                    <div className="md:hidden absolute left-0 top-1 z-10">
                      <div className={`w-12 h-12 rounded-full border flex items-center justify-center font-mono text-xs font-semibold cursor-pointer transition-all duration-500 ${
                        isActive
                          ? "bg-gold text-space-deep border-gold shadow-[0_0_15px_rgba(197,168,128,0.4)] scale-105"
                          : isCompleted
                          ? "bg-[#c5a880]/15 text-[#c5a880] border-[#c5a880]/30"
                          : "bg-[#050914] text-slate-500 border-slate-800"
                      }`}
                      onClick={() => setActiveTimelineStep(idx)}
                      >
                        {isCompleted ? <Check className="w-3.5 h-3.5 stroke-[2.5]" /> : `0${idx + 1}`}
                      </div>
                    </div>

                    {/* Left Half (Desktop Only) */}
                    <div className="hidden md:block md:col-span-5 w-full">
                      {idx % 2 === 0 ? leftContent : rightContent}
                    </div>

                    {/* Center Node (Desktop Only) */}
                    <div className="hidden md:flex md:col-span-1 justify-center items-center h-full">
                      <div className="relative flex items-center justify-center h-full z-10 w-12">
                        <div className={`w-10 h-10 rounded-full border flex items-center justify-center font-mono text-xs font-semibold cursor-pointer transition-all duration-500 ${
                          isActive
                            ? "bg-gold text-space-deep border-gold font-bold shadow-[0_0_20px_rgba(197,168,128,0.3)] scale-110 active-glow"
                            : isCompleted
                            ? "bg-[#c5a880]/15 text-[#c5a880] border-[#c5a880]/30"
                            : "bg-[#050914] text-slate-500 border-slate-800 hover:border-gold/30"
                        }`}
                        onClick={() => setActiveTimelineStep(idx)}
                        >
                          {isCompleted ? <Check className="w-3.5 h-3.5 stroke-[2.5]" /> : `0${idx + 1}`}
                        </div>
                      </div>
                    </div>

                    {/* Right Half (Desktop & Mobile) */}
                    <div className="md:col-span-4 lg:col-span-5 w-full pl-16 md:pl-0">
                      <div className="md:hidden mb-3">
                        <span className="font-mono text-xs text-gold/60 tracking-widest uppercase block mb-0.5">
                          {stage.phase} // STEP {idx + 1}
                        </span>
                        <span className="font-mono text-[9px] text-slate-500 block mb-1">{stage.duration}</span>
                        <h3 className={`font-serif font-light text-lg tracking-tight transition-all duration-500 ${isActive ? "text-gold" : "text-slate-300"}`}>
                          {stage.name}
                        </h3>
                      </div>
                      
                      {idx % 2 === 0 ? rightContent : leftContent}
                    </div>

                  </div>
                );
              })}
            </div>

          </div>

          {/* Interactive control info block */}
          <div className="mt-16 text-center text-[11px] font-mono text-slate-500 tracking-widest">
            <span>[ SCROLL THROUGH INTERFACES TO FILL LIFE-CYCLE PROTOCOLS // SELECT STAGES TO FOCUS ACTUATION ]</span>
          </div>

        </div>
      </section>

      {/* 4. STRATEGIC COVERAGE (GLOBAL INFLUENCE SPHERE) */}
      <section id="coverage" className="relative py-28 border-t border-gold/10 bg-[#050505] overflow-hidden px-4 md:px-8">
        
        {/* Layer 1: Background gold radial haze */}
        <div className="absolute inset-0 bg-radial from-[#C8A96B]/5 via-transparent to-transparent pointer-events-none blur-3xl z-0" />
        
        {/* Subtle grid accent */}
        <div className="absolute inset-0 intel-grid opacity-[0.07] pointer-events-none z-0" />

        <div className="max-w-7xl mx-auto relative z-10">
          <LineReveal className="mb-16" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left/Graphic Block: Global Influence Sphere Visualization */}
            <div className="lg:col-span-7 relative flex flex-col items-center justify-center min-h-[480px] md:min-h-[560px] overflow-hidden">
              
              {/* Telemetry metadata block coordinates */}
              <div className="absolute top-0 left-0 font-mono text-[9px] text-[#C8A96B]/50 tracking-widest space-y-0.5 pointer-events-none uppercase">
                <p>// HEURISTIC COVERAGE MATRIX</p>
                <p>POSTURE: REVOLVING OUTLOOKS</p>
                <p>NETWORK SPHERE: OPERATIONAL</p>
              </div>

              {/* Responsive Container for the entire SVG Influence Sphere */}
              <div className="w-full max-w-[500px] mx-auto aspect-square relative z-10 flex items-center justify-center">
                
                {/* SVG Visual Stack with Layer 2 (Influence Sphere) and Layer 3 (City Nodes) */}
                <svg 
                  className="w-full h-full overflow-visible" 
                  viewBox="0 0 600 600" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Outer Orbit Sphere Rings */}
                  <circle cx="300" cy="300" r="100" stroke="#C8A96B" strokeWidth="0.5" strokeOpacity="0.05" />
                  <circle cx="300" cy="300" r="190" stroke="#C8A96B" strokeWidth="0.8" strokeOpacity="0.08" />
                  <circle cx="300" cy="300" r="270" stroke="#C8A968" strokeWidth="0.5" strokeOpacity="0.03" strokeDasharray="3 9" />
                  
                  {/* Dynamic Radial Connection Lines (Layer 2) */}
                  {coverageCities.map((city, idx) => {
                    const baseAngleDeg = idx * 60;
                    const totalAngleRad = ((baseAngleDeg + coverageOrbitAngle) * Math.PI) / 180;
                    const cx = 300 + 190 * Math.sin(totalAngleRad);
                    const cy = 300 - 190 * Math.cos(totalAngleRad);
                    const isHovered = selectedRegion === city.id;

                    return (
                      <motion.line
                        key={`line-${city.id}`}
                        x1="300"
                        y1="300"
                        x2={cx}
                        y2={cy}
                        stroke="#C8A96B"
                        strokeWidth={isHovered ? "1.2" : "0.6"}
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: isHovered ? 0.65 : 0.15 }}
                        viewport={{ once: true }}
                        transition={{ 
                          pathLength: { delay: 1.2, duration: 1.5, ease: "easeInOut" },
                          opacity: { duration: 0.3 }
                        }}
                      />
                    );
                  })}

                  {/* Center Globe Core with subtle scale pulse */}
                  <g>
                    {/* Glowing outer aura */}
                    <circle cx="300" cy="300" r="32" fill="url(#coreGlow)" className="opacity-40" />
                    
                    {/* Pulsing center core circle */}
                    <motion.circle 
                      cx="300" 
                      cy="300" 
                      r="16" 
                      fill="#C8A96B" 
                      style={{ filter: "drop-shadow(0 0 16px rgba(200, 169, 107, 0.75))" }}
                      animate={{ scale: [1, 1.02, 1] }} 
                      transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }} 
                    />
                    
                    {/* Core Labels */}
                    <text 
                      x="300" 
                      y="336" 
                      fill="#C8A96B" 
                      fontSize="9" 
                      fontWeight="600" 
                      letterSpacing="2.5" 
                      textAnchor="middle" 
                      className="font-mono opacity-80 select-none pointer-events-none uppercase"
                    >
                      GLOBAL STRATEGIC
                    </text>
                    <text 
                      x="300" 
                      y="347" 
                      fill="#8d8d8d" 
                      fontSize="6.5" 
                      fontWeight="400" 
                      letterSpacing="1.5" 
                      textAnchor="middle" 
                      className="font-mono opacity-50 select-none pointer-events-none uppercase"
                    >
                      COVERAGE
                    </text>
                  </g>

                  {/* Gradient definition for the Core Glow effect */}
                  <defs>
                    <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#C8A96B" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#C8A96B" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Layer 3: Dynamic City Nodes orbiting very slowly & Layer 4: Interactive Labels */}
                  {coverageCities.map((city, idx) => {
                    const baseAngleDeg = idx * 60;
                    const totalAngleRad = ((baseAngleDeg + coverageOrbitAngle) * Math.PI) / 180;
                    const cx = 300 + 190 * Math.sin(totalAngleRad);
                    const cy = 300 - 190 * Math.cos(totalAngleRad);
                    const isHovered = selectedRegion === city.id;
                    const textOnRight = cx > 300;

                    return (
                      <g key={city.id} className="select-none">
                        {/* Dynamic sequential scale activation of nodes */}
                        <motion.g
                          initial={{ scale: 0, opacity: 0 }}
                          whileInView={{ scale: 1, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ 
                            type: "spring",
                            stiffness: 80,
                            damping: 14,
                            delay: 1.8 + idx * 0.15 
                          }}
                        >
                          {/* Outer pulse aura for active city */}
                          <motion.circle 
                            cx={cx} 
                            cy={cy} 
                            r="12" 
                            stroke="#C8A96B" 
                            strokeWidth="0.5" 
                            fill="none" 
                            opacity={isHovered ? 0.65 : 0.1} 
                            animate={{ scale: isHovered ? [1, 1.3, 1] : 1 }} 
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} 
                          />

                          {/* Interactive Solid Node Core */}
                          <circle 
                            cx={cx} 
                            cy={cy} 
                            r="6" 
                            fill={isHovered ? "#fff" : "#C8A96B"} 
                            stroke="#050505" 
                            strokeWidth="1.5" 
                            style={{ 
                              filter: isHovered ? "drop-shadow(0 0 10px rgba(255, 255, 255, 0.95))" : "none",
                              transition: "fill 0.3s ease, filter 0.3s ease" 
                            }} 
                          />

                          {/* City Name Label with smooth opacity transition */}
                          <text 
                            x={textOnRight ? cx + 15 : cx - 15} 
                            y={cy + 3} 
                            fill={isHovered ? "#fff" : "rgba(200, 169, 107, 0.7)"} 
                            fontSize="10" 
                            fontWeight={isHovered ? "600" : "500"}
                            letterSpacing="1.2" 
                            textAnchor={textOnRight ? "start" : "end"} 
                            className="font-sans tracking-wide cursor-pointer uppercase transition-colors duration-300"
                            onClick={() => setSelectedRegion(city.id)}
                          >
                            {city.name}
                          </text>

                          {/* Minimal Coordinate indicator right below City Name */}
                          <text 
                            x={textOnRight ? cx + 15 : cx - 15} 
                            y={cy + 13} 
                            fill="rgba(148, 163, 184, 0.35)" 
                            fontSize="6.5" 
                            textAnchor={textOnRight ? "start" : "end"} 
                            className="font-mono tracking-widest pointer-events-none transition-colors duration-300"
                          >
                            {city.coordinates.split(',')[0]}
                          </text>
                        </motion.g>

                        {/* Large, invisible pointer handler for perfect hover tracking */}
                        <circle 
                          cx={cx} 
                          cy={cy} 
                          r="28" 
                          fill="transparent" 
                          className="cursor-pointer" 
                          onMouseEnter={() => setSelectedRegion(city.id)}
                          onClick={() => setSelectedRegion(city.id)}
                        />
                      </g>
                    );
                  })}
                </svg>

              </div>

              {/* Bottom interaction label hint */}
              <div className="absolute bottom-0 font-mono text-[9px] text-slate-600 tracking-wider pointer-events-none">
                [ INTERACTIVE RADIAL SYSTEM: HOVER SPHERES TO EXAMINE POSTURE ]
              </div>
            </div>

            {/* Right/Info Block: Premium Information Card (Layer 4) */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <span className="font-mono text-xs tracking-widest text-[#C8A96B] uppercase block mb-3">
                // GEOPOLITICAL COVERAGE Area
              </span>
              <h2 className="font-serif font-light text-3xl sm:text-4xl text-white tracking-tight leading-tight mb-8">
                Strategic <span className="font-serif italic text-[#C8A96B] font-normal">Global Footprint</span>
              </h2>

              {/* Content Card display with precise opacity-only transition */}
              <div className="relative min-h-[300px]" id="coverage-details-pane">
                <AnimatePresence mode="wait">
                  {coverageCities.map((city) => {
                    if (city.id !== selectedRegion) return null;
                    return (
                      <motion.div
                        key={city.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="bg-[#0b0c10]/70 border border-[#C8A96B]/15 p-6 rounded-md brutal-border relative min-h-[290px] flex flex-col justify-between"
                      >
                        <div className="space-y-4">
                          {/* City Name & Role */}
                          <div>
                            <h3 className="font-serif italic text-2xl font-light text-[#f4e6be]">
                              {city.name}
                            </h3>
                            <p className="text-[11px] font-mono text-[#C8A96B] uppercase tracking-wider mt-1">
                              {city.role}
                            </p>
                          </div>

                          {/* Focus statement */}
                          <p className="text-xs font-sans text-slate-400 font-light leading-relaxed">
                            {city.focus}
                          </p>

                          {/* Highlights section with clean bullets */}
                          <div className="space-y-1.5 pt-2">
                            <span className="font-mono text-[8px] text-slate-500 tracking-wider block uppercase">
                              // ENGAGEMENT PILLARS
                            </span>
                            {city.highlights.map((item, idx) => (
                              <div key={idx} className="flex items-center space-x-2.5 text-[11px] text-slate-300 font-light font-sans">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#C8A96B]/80 flex-shrink-0" />
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 5. STRATEGIC INTELLIGENCE NETWORK */}
      <section 
        id="network" 
        className="relative py-28 border-t border-gold/10 bg-[#050505] px-4 md:px-8 overflow-hidden"
      >
        
        {/* Layer 3: Ambient Background subtle golden atmospheric gradient rotating slowly */}
        <motion.div
          className="absolute inset-0 pointer-events-none opacity-25 blur-3xl z-0"
          style={{
            background: "radial-gradient(circle at 60% 40%, rgba(200, 169, 107, 0.12) 0%, transparent 60%)",
          }}
          animate={{
            x: ["-4%", "4%", "-2%", "2%", "-4%"],
            y: ["-2%", "2%", "4%", "-4%", "-2%"],
            scale: [0.95, 1.05, 1.02, 0.98, 0.95]
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Dynamic real-time signal ticker indicator top-left overlay */}
        <AnimatePresence>
          {hudActiveSignal && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="absolute top-8 left-8 z-35 bg-[#0b0b0d] border border-[#C8A96B]/35 px-4 py-2 rounded-xs flex items-center gap-2.5 shadow-[0_0_15px_rgba(200,169,107,0.1)] pointer-events-none"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C8A96B] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C8A96B]"></span>
              </span>
              <span className="font-mono text-[9px] font-bold tracking-widest text-[#f4e6be] uppercase">
                {hudActiveSignal}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-7xl mx-auto relative z-10"
        >
          <LineReveal className="mb-16" />
          
          {/* Stage 1: Title fades in */}
          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }
            }}
            className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8"
          >
            <div className="max-w-xl">
              <span className="font-mono text-xs tracking-widest text-[#C8A96B] block mb-3 uppercase">// Strategic Intelligence Network</span>
              <h2 className="font-serif font-light text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight">
                Strategic <span className="font-serif italic text-[#C8A96B] font-normal">Intelligence Network</span>
              </h2>
            </div>
            <p className="font-sans text-sm text-slate-400 font-light max-w-lg leading-relaxed tracking-wide">
              A curated network of senior advisors, former diplomats, policy specialists, energy experts and defense professionals operating across critical global markets. Built exclusively on elite relationships and discreet access.
            </p>
          </motion.div>

          {/* Network Visualization Container */}
          <motion.div 
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { delay: 0.3, duration: 1.2 } }
            }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
          >
            
            {/* Left Arena: Organic Network Geometry Board (Stage 2) */}
            <div className="lg:col-span-8 bg-[#0b0c10]/40 border border-white/[0.04] p-4 md:p-8 rounded-lg overflow-hidden relative min-h-[500px] md:min-h-[600px] flex items-center justify-center brutal-border">
              
              {/* Telemetry coordinate overlays */}
              <div className="absolute top-4 right-4 font-mono text-[9px] text-slate-600 tracking-wider space-y-0.5 pointer-events-none uppercase">
                <p>STATUS: UNIFIED FEED</p>
                <p>PROTOCOL: SECURE SHA-256</p>
              </div>

              <div className="absolute bottom-4 left-4 pointer-events-none font-mono text-[9px] text-[#C8A96B]/50 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C8A96B] animate-ping" />
                <span>EXPERT NODES DETECTED: 100+ GLOBAL COVERS</span>
              </div>

              {/* Graphic Stage wrapper */}
              <div className="w-full max-w-[580px] mx-auto aspect-square relative flex items-center justify-center">
                
                <svg 
                  className="w-full h-full overflow-visible select-none" 
                  viewBox="0 0 600 600" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Subtle outer connection orbit frames */}
                  <circle cx="300" cy="300" r="120" stroke="#C8A96B" strokeWidth="0.5" strokeOpacity="0.04" />
                  <circle cx="300" cy="300" r="210" stroke="#C8A96B" strokeWidth="0.5" strokeOpacity="0.05" />
                  
                  {/* Stage 3: Connection lines draw themselves */}
                  <g>
                    {NETWORK_CONNECTIONS.map((conn, idx) => {
                      const isTrunk = conn.type === "trunk";
                      return (
                        <motion.line
                          key={`line-${idx}`}
                          x1={conn.x1}
                          y1={conn.y1}
                          x2={conn.x2}
                          y2={conn.y2}
                          stroke="#C8A96B"
                          strokeWidth={isTrunk ? "1.4" : conn.type === "bridge" ? "0.8" : "0.5"}
                          strokeOpacity={isTrunk ? 0.35 : conn.type === "bridge" ? 0.22 : 0.15}
                          initial={{ pathLength: 0 }}
                          variants={{
                            visible: {
                              pathLength: 1,
                              transition: { 
                                duration: 1.8, 
                                ease: "easeInOut", 
                                delay: 0.8 + (idx % 20) * 0.02 
                              }
                            }
                          }}
                        />
                      );
                    })}
                  </g>

                  {/* Stage 5: Floating Intelligence Signals along path coordinates */}
                  <g>
                    {NETWORK_CONNECTIONS.filter((_, idx) => idx % 4 === 0).map((conn, idx) => (
                      <motion.circle
                        key={`particle-${idx}`}
                        r="2"
                        fill="#C8A96B"
                        style={{ filter: "drop-shadow(0 0 5px #C8A96B)" }}
                        animate={{
                          cx: [conn.x1, conn.x2],
                          cy: [conn.y1, conn.y2],
                          opacity: [0, 0.9, 0.9, 0]
                        }}
                        transition={{
                          duration: 4.0 + (idx % 3) * 1.5,
                          repeat: Infinity,
                          repeatDelay: 3.5 + (idx % 4) * 2.5,
                          ease: "easeInOut",
                          delay: 2.6 + (idx % 5) * 0.3
                        }}
                      />
                    ))}
                  </g>

                  {/* Central FLS Core Sphere node */}
                  <g>
                    <circle cx="300" cy="300" r="28" fill="url(#centralCoreGlow)" className="opacity-30" />
                    <circle cx="300" cy="300" r="10" fill="#050505" stroke="#C8A96B" strokeWidth="1.5" />
                    <circle cx="300" cy="300" r="4.5" fill="#C8A96B" />
                    <text 
                      x="300" 
                      y="335" 
                      fill="#C8A96B" 
                      fontSize="9" 
                      letterSpacing="2" 
                      textAnchor="middle" 
                      className="font-mono opacity-85 uppercase font-medium select-none pointer-events-none"
                    >
                      FLS CORE
                    </text>
                  </g>

                  <defs>
                    <radialGradient id="centralCoreGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#C8A96B" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#C8A96B" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Stage 4: Nodes activate sequentially */}
                  <g>
                    {NETWORK_NODES.map((node, idx) => {
                      const isHovered = hoveredNetworkNode?.id === node.id;
                      
                      return (
                        <g 
                          key={node.id}
                          className="cursor-pointer group"
                          onMouseEnter={() => setHoveredNetworkNode(node)}
                          onMouseLeave={() => setHoveredNetworkNode(null)}
                        >
                          
                          {/* Golden aura pulse on node hover */}
                          <circle 
                            cx={node.x} 
                            cy={node.y} 
                            r={isHovered ? 14 : 0} 
                            fill="none" 
                            stroke="#C8A96B" 
                            strokeWidth="0.5" 
                            strokeOpacity="0.4"
                            className="transition-all duration-300"
                          />

                          {/* Dynamic Entrance variant wrapper */}
                          <motion.g
                            variants={{
                              hidden: { scale: 0, opacity: 0 },
                              visible: {
                                scale: 1,
                                opacity: 0.7,
                                transition: {
                                  type: "spring",
                                  stiffness: 90,
                                  damping: 15,
                                  delay: 1.4 + idx * 0.03
                                }
                              }
                            }}
                            animate={isHovered ? { opacity: 0.95 } : { opacity: [0.65, 0.85, 0.65] }}
                            transition={
                              isHovered 
                                ? { duration: 0.2 } 
                                : { repeat: Infinity, duration: 8, ease: "easeInOut", delay: (idx % 7) * 0.4 }
                            }
                          >
                            
                            {/* Shape-differentiated luxury categories */}
                            
                            {/* 1. Former Diplomats: Solid Gold Circle */}
                            {node.shape === "circle" && (
                              <circle 
                                cx={node.x} 
                                cy={node.y} 
                                r={isHovered ? "5.5" : "4.2"} 
                                fill="#C8A96B" 
                                className="transition-all duration-300"
                              />
                            )}

                            {/* 2. Policy Specialists: Double Ring Circle */}
                            {node.shape === "double-ring" && (
                              <g>
                                <circle 
                                  cx={node.x} 
                                  cy={node.y} 
                                  r={isHovered ? "7.5" : "6.0"} 
                                  fill="none" 
                                  stroke="#C8A96B" 
                                  strokeWidth="0.75" 
                                  className="transition-all duration-300"
                                />
                                <circle 
                                  cx={node.x} 
                                  cy={node.y} 
                                  r="2.5" 
                                  fill="#C8A96B" 
                                />
                              </g>
                            )}

                            {/* 3. Energy Advisors: Hexagon */}
                            {node.shape === "hexagon" && (() => {
                              const hr = isHovered ? 6.5 : 5.0;
                              const pts = Array.from({ length: 6 }).map((_, i) => {
                                const angle = (i * Math.PI) / 3;
                                return `${node.x + hr * Math.cos(angle)},${node.y + hr * Math.sin(angle)}`;
                              }).join(" ");
                              return (
                                <polygon 
                                  points={pts} 
                                  fill="#C8A96B" 
                                  className="transition-all duration-300"
                                />
                              );
                            })()}

                            {/* 4. Defense Experts: Diamond Shape */}
                            {node.shape === "diamond" && (() => {
                              const dr = isHovered ? 6.5 : 5.0;
                              const pts = `${node.x},${node.y - dr * 1.3} ${node.x + dr * 1.0},${node.y} ${node.x},${node.y + dr * 1.3} ${node.x - dr * 1.0},${node.y}`;
                              return (
                                <polygon 
                                  points={pts} 
                                  fill="#C8A96B" 
                                  className="transition-all duration-300"
                                />
                              );
                            })()}

                          </motion.g>

                          {/* Invisible larger hover hitbox pad */}
                          <circle 
                            cx={node.x} 
                            cy={node.y} 
                            r="15" 
                            fill="transparent" 
                          />
                        </g>
                      );
                    })}
                  </g>
                </svg>

                {/* Floating dynamic Executive Info Panel (Fades in, Translate Y: 8px -> 0) */}
                <AnimatePresence>
                  {hoveredNetworkNode && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="absolute z-40 bg-[#0d0d0f]/98 border border-[#C8A96B]/30 p-4 rounded-sm shadow-2xl w-64 text-left pointer-events-none font-sans"
                      style={{
                        left: `${(hoveredNetworkNode.x / 600) * 100}%`,
                        top: `${(hoveredNetworkNode.y / 600) * 100 - 3}%`,
                        transform: "translate(-50%, -112%)",
                      }}
                    >
                      {/* Decorative border frame corners */}
                      <span className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-[#C8A96B]/50" />
                      <span className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-[#C8A96B]/50" />
                      <span className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-[#C8A96B]/50" />
                      <span className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-[#C8A96B]/50" />

                      <div className="space-y-3 font-sans">
                        <div className="flex justify-between items-center border-b border-white/[0.08] pb-2">
                          <span className="font-mono text-[9px] font-bold tracking-widest text-[#C8A96B] uppercase">
                            {hoveredNetworkNode.cluster === "Diplomacy" && "Former Diplomat"}
                            {hoveredNetworkNode.cluster === "Policy" && "Policy Specialist"}
                            {hoveredNetworkNode.cluster === "Energy" && "Energy Advisor"}
                            {hoveredNetworkNode.cluster === "Defense" && "Defense Advisor"}
                          </span>
                          <span className="font-mono text-[8px] text-slate-500 font-bold">{hoveredNetworkNode.code}</span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-[10px] font-mono leading-none pt-0.5">
                          <div>
                            <span className="text-slate-500 block text-[7px] uppercase tracking-wider mb-1">REGION:</span>
                            <span className="text-slate-200 font-medium">{hoveredNetworkNode.region}</span>
                          </div>
                          <div>
                            <span className="text-slate-500 block text-[7px] uppercase tracking-wider mb-1">EXPERIENCE:</span>
                            <span className="text-[#C8A96B] font-bold">{hoveredNetworkNode.experience}</span>
                          </div>
                        </div>

                        <div className="space-y-1 pt-1">
                          <span className="text-slate-500 block text-[7px] font-mono uppercase tracking-wider">SPECIALIZATION:</span>
                          <div className="space-y-1 text-[11px] text-slate-300 font-light leading-snug font-sans">
                            {hoveredNetworkNode.specialty.map((spec: string, i: number) => (
                              <div key={i} className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#C8A96B]/80 flex-shrink-0" />
                                <span>{spec}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </div>

            {/* Right Side: Concept presentation inspired by McKinsey & Bloomberg */}
            <div className="lg:col-span-4 space-y-8 flex flex-col justify-center">
              <div className="bg-[#0b0c10]/75 border border-white/[0.03] p-8 rounded-lg brutal-border relative">
                <span className="font-mono text-[9px] text-slate-500 tracking-wider block mb-2">// COGNITIVE MAP INTEGRATION</span>
                <h3 className="font-serif italic text-2xl font-light text-[#f4e6be] mb-4">
                  Discreet Coordination
                </h3>
                <p className="text-xs text-slate-400 font-light leading-relaxed mb-6">
                  This network exists entirely off-grid. Members operate through strict coded identification protocols. Our firm secures direct, advisory access to state authorities, regulatory directors, and subsea defense controllers to preempt geopolitical divergence.
                </p>

                {/* Key Categories Shapes guide card */}
                <div className="space-y-3 border-t border-white/[0.06] pt-6">
                  <span className="font-mono text-[8px] text-slate-500 tracking-wider block uppercase mb-1">Expert Classifier Legend</span>
                  
                  <div className="flex items-center gap-4 text-xs font-sans">
                    <span className="w-2 h-2 rounded-full bg-[#C8A96B] flex-shrink-0" />
                    <span className="text-slate-400 font-light">Former Diplomats (Solid Sphere)</span>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-sans">
                    <span className="w-2.5 h-2.5 border border-[#C8A96B] rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="w-1 h-1 rounded-full bg-[#C8A96B]" />
                    </span>
                    <span className="text-slate-400 font-light">Policy Specialists (Double Ring)</span>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-sans">
                    <span className="w-2.5 h-2.5 bg-[#C8A96B] flex-shrink-0" style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }} />
                    <span className="text-slate-400 font-light">Energy Advisors (Hexagon)</span>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-sans">
                    <span className="w-2 h-2 bg-[#C8A96B] transform rotate-45 flex-shrink-0" />
                    <span className="text-slate-400 font-light">Defense Experts (Diamond)</span>
                  </div>
                </div>
              </div>
            </div>

          </motion.div>

          {/* Bottom Metrics: Smooth count-up triggered once on entrance */}
          <motion.div 
            onViewportEnter={() => setMetricsStarted(true)}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mt-20 pt-16 border-t border-[#C8A96B]/10 max-w-5xl mx-auto"
          >
            <div className="text-center">
              <span className="block text-3xl md:text-4xl font-bold font-serif italic text-[#C8A96B] tracking-tight mb-2">
                {expertsCount}+
              </span>
              <span className="block text-slate-400 text-xs uppercase tracking-widest font-mono text-[9px]">Global Experts</span>
            </div>

            <div className="text-center">
              <span className="block text-3xl md:text-4xl font-bold font-serif italic text-[#C8A96B] tracking-tight mb-2">
                {countriesCount}+
              </span>
              <span className="block text-slate-400 text-xs uppercase tracking-widest font-mono text-[9px]">Countries</span>
            </div>

            <div className="text-center">
              <span className="block text-3xl md:text-4xl font-bold font-serif italic text-[#C8A96B] tracking-tight mb-2">
                {domainsCount}
              </span>
              <span className="block text-[#C8A96B] font-mono text-[9px] tracking-widest uppercase mb-1">Strategic Domains</span>
            </div>

            <div className="text-center">
              <span className="block text-3xl md:text-4xl font-bold font-serif italic text-[#C8A96B] tracking-tight mb-2">
                {experienceCount}+
              </span>
              <span className="block text-slate-400 text-xs uppercase tracking-widest font-mono text-[9px]">Years Avg Experience</span>
            </div>
          </motion.div>

        </motion.div>
      </section>
      {/* 5. LEADERSHIP & SENIOR ADVISORS - MOVED TO SUB-PAGE */}
        </>
      ) : (
        <div className="pt-24 min-h-[95vh] flex flex-col justify-start bg-[#050505] relative z-10">
          <div className="max-w-7xl mx-auto px-6 md:px-8 w-full pt-16 pb-6">
            <a 
              href="#" 
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = "";
              }}
              className="inline-flex items-center space-x-2.5 text-xs font-mono tracking-[0.2em] text-gold hover:text-white transition-all duration-300 transform hover:-translate-x-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>RETURN TO PLATFORM DIRECTIVES</span>
            </a>
          </div>

          {/* LEADERSHIP & SENIOR ADVISORS (SUB-PAGE SPECIFIC INTERACTIVE GRID) */}
          <section 
            id="leadership" 
            className="relative py-20 bg-[#050505] px-4 md:px-8 overflow-hidden"
          >
            {/* Layer 1: Subtle background ambient gold halo */}
            <div className="absolute inset-0 bg-radial from-[#C8A96B]/5 via-transparent to-transparent pointer-events-none blur-3xl z-0" />
            <div className="absolute inset-0 intel-grid opacity-[0.04] pointer-events-none z-0" />

            <div className="max-w-7xl mx-auto relative z-10">
              <LineReveal className="mb-16" />
              
              {/* Header Layout */}
              <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
                <div className="max-w-xl">
                  <span className="font-mono text-xs tracking-widest text-gold uppercase block mb-3">// PRIVATE ADVISORY CONSTITUTION</span>
                  <h2 className="font-serif font-light text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight">
                    Leadership & <span className="font-serif italic text-gold font-normal">Senior Advisors</span>
                  </h2>
                </div>
                <p className="font-sans text-sm text-slate-400 font-light max-w-lg leading-relaxed tracking-wide">
                  A multidisciplinary leadership team with experience spanning strategy, public policy, geopolitical intelligence, energy and security.
                </p>
              </div>

              {/* MAIN EXECUTIVE CORE SHOWCASE */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start min-h-[500px]">
                {/* LEFT COLUMN: Large Executive Portrait (Rearranged & Scaled Down) */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-4 max-w-xs mx-auto lg:mx-0 relative w-full aspect-[4/5] rounded-sm overflow-hidden border border-gold/15 bg-black shadow-[0_0_100px_rgba(197,168,128,0.10)] flex items-center justify-center"
                >
                  <StrategicMonolithAvatar activeAdvisorIdx={activeAdvisorIdx} advisors={ADVISORS} />

                  {/* Minimal subtle corner brackets only, no textual noise */}
                  <div className="absolute top-4 left-4 w-3.5 h-3.5 border-t border-l border-gold/20 pointer-events-none z-30" />
                  <div className="absolute top-4 right-4 w-3.5 h-3.5 border-t border-r border-gold/20 pointer-events-none z-30" />
                  <div className="absolute bottom-4 left-4 w-3.5 h-3.5 border-b border-l border-gold/20 pointer-events-none z-30" />
                  <div className="absolute bottom-4 right-4 w-3.5 h-3.5 border-b border-r border-gold/20 pointer-events-none z-30" />
                </motion.div>

                {/* RIGHT COLUMN: Senior Executive Information Panel (Expanded to lg:col-span-8) */}
                <div className="lg:col-span-8 flex flex-col justify-between h-full min-h-[420px]">
                  
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeAdvisorIdx}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16 }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className="space-y-8"
                    >
                      {/* Title & Classification (De-emphasized name, prioritized capability and role) */}
                      <div>
                        <span className="font-mono text-[9px] tracking-[0.25em] text-[#C8A96B] uppercase font-bold block mb-2">
                          // DIRECTIVE LEADERSHIP POSTURE
                        </span>
                        <h3 className="font-serif font-light text-2xl sm:text-3xl md:text-4xl text-white tracking-tight leading-tight mb-2">
                          {ADVISORS[activeAdvisorIdx].role}
                        </h3>
                        <div className="flex items-center space-x-2 mt-4 text-slate-400 select-none">
                          <span className="font-mono text-[9px] tracking-widest text-[#C8A96B] uppercase font-semibold">ADVISORY IDENTIFIER:</span>
                          <span className="font-mono text-[10px] tracking-wider font-light text-white font-medium bg-[#C8A96B]/10 px-2 py-0.5 rounded-[2px] border border-[#C8A96B]/20">
                            {ADVISORS[activeAdvisorIdx].name}
                          </span>
                        </div>
                      </div>

                      <div className="h-[1px] w-full bg-gradient-to-r from-gold/30 via-gold/15 to-transparent" />

                      {/* Biography text */}   {/* Biography text */}
                      <p className="font-sans text-sm sm:text-[15px] leading-relaxed text-slate-300 font-light tracking-wide">
                        {ADVISORS[activeAdvisorIdx].bio}
                      </p>

                      <div className="h-[1px] w-full bg-gradient-to-r from-gold/30 via-gold/15 to-transparent" />

                      {/* Dynamic regional city marker & Connection trace */}
                      <div className="py-2">
                        <span className="font-mono text-[9px] text-slate-500 tracking-[0.15em] block uppercase font-bold mb-4">
                          GLOBAL ADVISORY CORRELATION
                        </span>
                        <div className="relative flex flex-wrap gap-x-6 gap-y-3 font-mono text-[10px] tracking-widest text-[#E2E8F0] select-none">
                          {advisorsCitiesList.map((city) => {
                            const isCityActive = ADVISORS[activeAdvisorIdx].location === city;
                            return (
                              <div 
                                key={city} 
                                className={`relative py-1 transition-colors duration-400 ${isCityActive ? 'text-gold font-bold' : 'text-slate-600'}`}
                              >
                                <span>{city.toUpperCase()}</span>
                                {isCityActive && (
                                  <motion.div 
                                    layoutId="activeCityConnectorLine"
                                    className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-[#C8A96B] shadow-[0_1px_6px_rgba(200,169,107,0.5)]"
                                    transition={{ type: "spring", stiffness: 120, damping: 15 }}
                                  />
                                )}
                                {isCityActive && (
                                  <span className="absolute -top-1 -right-2 w-1 h-1 rounded-full bg-gold shadow-[0_0_5px_#C8A96B]" />
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="h-[1px] w-full bg-gradient-to-r from-gold/30 via-gold/15 to-transparent" />

                      {/* Core expertise domains */}
                      <div className="space-y-3.5">
                        <span className="font-mono text-[9px] text-slate-500 tracking-[0.15em] block uppercase font-bold">
                          PRIMARY ADVISORY METRICS
                        </span>
                        <div className="flex flex-col gap-2.5">
                          {ADVISORS[activeAdvisorIdx].expertise.map((exp, skillIdx) => (
                            <div 
                              key={skillIdx}
                              className="flex items-center space-x-3 text-xs text-slate-200 font-light font-sans tracking-wide"
                            >
                              <span className="w-1.5 h-1.5 bg-[#C8A96B] flex-shrink-0" style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }} />
                              <span>{exp}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                    </motion.div>
                  </AnimatePresence>

                  {/* Bottom Executive Navigation system: [01] [02] [03] [04] [05] [06] */}
                  <div className="mt-16 pt-8 border-t border-slate-900">
                    <span className="font-mono text-[9px] text-slate-500 tracking-[0.15em] block uppercase font-bold mb-4">
                      SELECT EXECUTIVE DOSSIER
                    </span>
                    <div className="flex flex-wrap gap-2.5 font-mono text-xs">
                      {ADVISORS.map((adv, idx) => {
                        const isActive = activeAdvisorIdx === idx;
                        return (
                          <button
                            key={adv.id}
                            onClick={() => setActiveAdvisorIdx(idx)}
                            className={`group px-3.5 py-2.5 border rounded-xs flex items-center space-x-3 transition-all duration-300 ${
                              isActive 
                                ? 'border-[#C8A96B] bg-[#C8A96B]/10 text-[#C8A96B] shadow-[0_0_12px_rgba(200,169,107,0.15)]' 
                                : 'border-slate-800/80 bg-space-panel/10 text-slate-400 hover:border-[#C8A96B]/30 hover:text-slate-100'
                            }`}
                          >
                            <span className={`text-[10px] ${isActive ? 'text-gold font-bold' : 'text-slate-500 group-hover:text-gold transition-colors'}`}>
                              [{adv.id}]
                            </span>
                            <span className="font-sans font-light text-[11px] tracking-wide">
                              {adv.name}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                </div>

              </div>
            </div>
          </section>

          {/* Founding Vision Section */}
          <FoundingVision />
        </div>
      )}

      {activePage === "home" && (
        <>
          {/* 6. FRONTIER BRIEF (DOSSIER FLUID FILE ACCESS SELECTOR) */}
          <section id="brief" className="relative py-28 border-t border-gold/10 intel-grid px-4 md:px-8">
        <div className="max-w-7xl mx-auto relative z-10">
          <LineReveal className="mb-16" />
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="font-mono text-xs tracking-widest text-gold uppercase block mb-3">// DECLASSIFIED DOSSIERS</span>
              <h2 className="font-serif font-light text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
                Frontier <span className="font-serif italic text-gold font-normal">Brief Archives</span>
              </h2>
            </div>
            <p className="font-sans text-sm text-slate-400 font-light max-w-md leading-relaxed tracking-wide">
              Selected intelligence excerpts available for academic and strategic evaluation. Hover over or tap dossiers to unfold critical briefs on trade and digital market parameters.
            </p>
          </div>

          {/* dossiers display area */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BRIEFS.map((brief) => {
              const isOpen = activeBriefId === brief.id;
              return (
                <div
                  key={brief.id}
                  className="relative group cursor-pointer focus:outline-hidden"
                  onClick={() => setActiveBriefId(isOpen ? null : brief.id)}
                  onMouseEnter={() => setActiveBriefId(brief.id)}
                  onMouseLeave={() => setActiveBriefId(null)}
                >
                  {/* Manila File Folder Back Sheet Backdrop Visuals */}
                  <div className="absolute inset-x-2 -top-2 h-10 bg-[#16213e] rounded-t-sm border-t border-x border-[#c5a880]/15 group-hover:-translate-y-1.5 transition-transform duration-300 pointer-events-none" />
                  
                  {/* Inside Documents sliding visual */}
                  <div className={`absolute inset-x-4 -top-1 bg-white p-3 rounded-xs flex flex-col justify-between transition-all duration-300 shadow-md ${
                    isOpen ? "-translate-y-8 rotate-1 opacity-100 z-10" : "opacity-0 -translate-y-2 pointer-events-none"
                  }`}>
                    <div className="space-y-1.5 pointer-events-none">
                      <div className="flex justify-between items-center text-[8px] font-mono text-[#03060d]">
                        <span>CODENAME: DOSSIER</span>
                        <span className="font-bold text-red-600">{brief.classification}</span>
                      </div>
                      <div className="w-full h-[1px] bg-[#03060d]/10" />
                      <p className="text-[#03060d] text-[10px] leading-tight font-serif italic text-left">
                        "{brief.title.slice(0, 45)}..."
                      </p>
                    </div>
                    <span className="font-mono text-[8px] text-[#03060d]/60 text-right mt-4">{brief.issueNum} EXCERPT</span>
                  </div>

                  {/* Primary Manila dossier Front Cover Panel */}
                  <div className="relative z-20 bg-[#0d1527] border border-gold/20 p-6 rounded-md min-h-[300px] flex flex-col justify-between hover:border-gold/50 shadow-lg transition-all duration-300 brutal-border bg-linear-to-b from-[#0d1527] to-[#040812]">
                    
                    {/* Header profile */}
                    <div className="flex justify-between items-center border-b border-gold/10 pb-3">
                      <span className="font-mono text-[9px] text-[#c5a880] tracking-widest font-semibold">{brief.issueNum}</span>
                      <span className="px-1.5 py-0.5 bg-slate-950 text-[8px] font-mono text-slate-400 tracking-widest rounded-xs uppercase">
                        {brief.classification}
                      </span>
                    </div>

                    {/* Case body info */}
                    <div className="py-4 flex-1 flex flex-col justify-center">
                      <span className="font-mono text-[9px] text-slate-500 block mb-1 uppercase">{brief.category}</span>
                      <h3 className="font-serif text-lg leading-tight text-white group-hover:text-gold transition-colors">
                        {brief.title}
                      </h3>
                      <p className="font-sans text-xs text-slate-400 font-light leading-relaxed mt-2 line-clamp-3">
                        {brief.summary}
                      </p>
                    </div>

                    {/* Bottom stamp */}
                    <div className="border-t border-slate-900 pt-3 flex justify-between items-center text-[10px] font-mono text-slate-500">
                      <span>{brief.date} ISSUE</span>
                      <span className="flex items-center gap-1 text-gold/80 hover:text-gold">
                        READ <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

          {/* PDF-Viewer Modal Excerpt Overlay */}
          <AnimatePresence>
            {activeBriefId && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="mt-12 max-w-4xl mx-auto glass-panel border border-gold/30 p-8 rounded-lg relative brutal-border hidden lg:block"
              >
                {(() => {
                  const bObj = BRIEFS.find(b => b.id === activeBriefId);
                  if (!bObj) return null;
                  return (
                    <div className="grid grid-cols-3 gap-8">
                      <div className="col-span-1 border-r border-gold/10 pr-6 flex flex-col justify-between">
                        <div>
                          <span className="font-mono text-[9px] text-gold/70 tracking-widest block">{bObj.issueNum} EXCERPT</span>
                          <h4 className="font-serif text-xl text-white mt-1 leading-tight">{bObj.title}</h4>
                          <span className="font-mono text-[10px] text-slate-500 mt-2 block">DEPUTY INTELLIGENCE REPORT</span>
                        </div>
                        <div className="space-y-2 mt-4 font-mono text-[10px] text-slate-500">
                          <p>CLASSIFICATION: {bObj.classification}</p>
                          <p>DATE RESOLVED: {bObj.date}</p>
                          <p>SOURCE KEY: FLS-DE-104</p>
                        </div>
                      </div>

                      <div className="col-span-2 space-y-4 text-left">
                        <div>
                          <span className="font-mono text-[9px] text-slate-500 uppercase block tracking-wider">DOCUMENT SUMMATION Excerpt:</span>
                          <p className="font-sans text-slate-300 font-light text-xs sm:text-sm leading-relaxed mt-1">
                            {bObj.summary}
                          </p>
                        </div>

                        <div>
                          <span className="font-mono text-[9px] text-slate-500 uppercase block tracking-wider mb-2">TARGET MONITORING PATHWAYS:</span>
                          <div className="space-y-2">
                            {bObj.points.map((p, idx) => (
                              <div key={idx} className="flex items-start space-x-2.5 text-xs text-slate-300 font-light">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold my-1.5 flex-shrink-0 animate-ping"></span>
                                <p className="leading-normal">{p}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="pt-2 flex justify-between items-center text-[10px] font-mono text-slate-500">
                          <span>SYSTEM: SECURE PORTAL</span>
                          <span className="text-gold flex items-center gap-1 border border-gold/20 bg-gold/5 px-2.5 py-1 rounded-sm">
                            <Download className="w-3 h-3" /> FULL TRANSCRIPT WITHHELD - GUEST LEVEL ONLY
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </motion.div>
            )}
          </AnimatePresence>

          {/* MOBILE DIRECTIVES INTERACTIVE VIEW */}
          <div className="mt-6 text-center text-xs font-mono text-slate-500 lg:hidden">
            [ TAP ANY FILE DOSSIER TO LOAD ITS SUMMARY CORE AND EXCERPT DATA ]
          </div>

        </div>
      </section>

      {/* 7. SIGNALS (TACTICAL REALTIME CRITICAL UPDATES DIRECTIVE) */}
      <section id="signals" className="relative py-28 border-t border-gold/10 bg-space-panel/10 px-4 md:px-8">
        <div className="max-w-7xl mx-auto relative z-10">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="font-mono text-xs tracking-widest text-[#c5a880] uppercase block mb-3">// LIVE INTERNAL COMMUNICATIONS FEED</span>
              <h2 className="font-serif font-light text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
                Intel <span className="font-serif italic text-[#c5a880] font-normal">Signals Log</span>
              </h2>
            </div>
            <p className="font-sans text-sm text-slate-400 font-light max-w-md leading-relaxed tracking-wide">
              Real-time monitoring streams from our Strategic Intelligence Cell. Numbered internally, these briefs reflect unpolished first-alert files for immediate cognisance.
            </p>
          </div>

          {/* Signals Grid Stacked List */}
          <div className="space-y-6">
            {SIGNALS.map((sig) => (
              <div 
                key={sig.id}
                className="glass-panel border-gold/10 hover:border-gold/30 p-6 rounded-md transition-all duration-300 bg-[#060b17]/50"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  
                  {/* Left Metadata Column */}
                  <div className="lg:col-span-3 flex flex-row lg:flex-col lg:space-y-3 justify-between lg:justify-start items-center lg:items-start border-b lg:border-b-0 lg:border-r border-gold/10 pb-4 lg:pb-0 lg:pr-6">
                    <div>
                      <span className="font-mono text-xs text-slate-500 tracking-wider">TELEMETRY CODE</span>
                      <h4 className="font-mono text-lg font-bold text-white tracking-widest mt-0.5">{sig.number}</h4>
                    </div>
                    
                    <div className="text-right lg:text-left mt-2 lg:mt-0">
                      <span className="font-mono text-[9px] text-slate-500 block mb-1">STABILITY RATINGS</span>
                      <span className={`px-2.5 py-0.5 rounded-sm font-mono text-[9px] tracking-widest font-semibold ${
                        sig.trend === "HIGH RISK" ? "bg-red-500/15 text-red-500 border border-red-500/25" :
                        sig.trend === "UPWARD" ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25" :
                        sig.trend === "IMPENDING" ? "bg-yellow-500/15 text-yellow-500 border border-yellow-500/25" :
                        "bg-blue-500/15 text-blue-400 border border-blue-500/25"
                      }`}>
                        {sig.trend}
                      </span>
                    </div>

                    <span className="hidden lg:block text-[10px] font-mono text-slate-500 pt-2">{sig.date}</span>
                  </div>

                  {/* Middle Narrative Content Column */}
                  <div className="lg:col-span-9 space-y-2.5">
                    <div className="flex flex-wrap justify-between items-center">
                      <h3 className="font-display font-medium text-base text-gold tracking-wide">
                        {sig.title}
                      </h3>
                      <span className="lg:hidden text-[10px] font-mono text-slate-500">{sig.date}</span>
                    </div>
                    <p className="font-sans text-xs text-slate-400 font-light leading-relaxed tracking-wide">
                      {sig.summary}
                    </p>
                    <div className="bg-space-deep/80 border border-slate-900/60 p-4 rounded-xs text-xs font-sans text-slate-300 font-light leading-relaxed italic">
                      {sig.content}
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 9. SELECTED ENGAGEMENTS (CASE STUDIES WITH BLINKING GEOLOCATED PROJECT CODES) */}
      <section id="engagements" className="relative py-28 border-t border-gold/10 px-4 md:px-8">
        <div className="max-w-7xl mx-auto relative z-10">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="font-mono text-xs tracking-widest text-gold uppercase block mb-3">// PROVEN ADVISORY PARADIGMS</span>
              <h2 className="font-serif font-light text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
                Selected <span className="font-serif italic text-gold font-normal">Advisory Cases</span>
              </h2>
            </div>
            <p className="font-sans text-sm text-slate-400 font-light max-w-md leading-relaxed tracking-wide">
              FLS respects absolute client privacy rules. While names and brand names remain classified, these verified study parameters demonstrate structural expertise.
            </p>
          </div>

          {/* Cases grid and details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            
            {/* Left Case list selector */}
            <div className="lg:col-span-5 flex flex-col space-y-4">
              {ENGAGEMENTS.map((cs) => {
                const isActive = activeCaseId === cs.id;
                return (
                  <button
                    key={cs.id}
                    onClick={() => setActiveCaseId(cs.id)}
                    className={`text-left p-6 rounded-md border transition-all duration-300 focus:outline-hidden ${
                      isActive 
                        ? "glass-panel border-gold/45 shadow-[0_4px_25px_rgba(197,168,128,0.12)] bg-space-accent/20" 
                        : "bg-space-panel/30 border-slate-900 hover:border-gold/20 hover:bg-space-panel/50"
                    }`}
                  >
                    <div className="flex flex-col space-y-1">
                      <span className="font-mono text-[9px] text-[#c5a880] tracking-widest uppercase block">
                        JURISDICTIONS MONITOR // {cs.jurisdictions} REGIONAL NODES
                      </span>
                      <h4 className={`font-display font-medium text-base transition-colors ${isActive ? "text-gold" : "text-white"}`}>
                        {cs.scope}
                      </h4>
                      <p className="text-[11px] text-slate-500 font-mono mt-2">{cs.duration} • {cs.region}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Case Viewer details Panel */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {ENGAGEMENTS.map((cs) => {
                  if (cs.id !== activeCaseId) return null;
                  return (
                    <motion.div
                      key={cs.id}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.4 }}
                      className="glass-panel border-gold/25 p-8 rounded-lg min-h-[400px] flex flex-col justify-between relative brutal-border bg-linear-to-b from-[#080d1a] to-[#03060d]"
                    >
                      <div>
                        {/* Dossier tag header */}
                        <div className="flex justify-between items-center border-b border-slate-900 pb-4 mb-6">
                          <div>
                            <span className="font-mono text-[9px] text-slate-500 tracking-wider">FLS MANDATE PROFILE CODE // {cs.id.toUpperCase()}</span>
                            <span className="font-mono text-xs text-[#c5a880] font-bold block mt-1">CONFIDENTIAL CLASSIFIED RECORD</span>
                          </div>
                          
                          <div className="text-right">
                            <span className="px-2 py-0.5 bg-red-600/15 border border-red-600/35 text-red-500 text-[8px] font-mono tracking-widest rounded-xs font-semibold">
                              RETAINED DECREE
                            </span>
                          </div>
                        </div>

                        {/* Title scope */}
                        <h3 className="font-serif font-light text-2xl text-white tracking-wide mb-3 leading-snug">
                          {cs.scope}
                        </h3>

                        {/* Highlight metric outline banner */}
                        <div className="bg-gold/5 border border-gold/15 px-4 py-3 rounded-xs flex justify-between items-center text-xs font-mono text-gold mb-6">
                          <span>CORE REVENUE IMPACT:</span>
                          <span className="font-bold font-serif italic text-sm text-white">"{cs.highlight}"</span>
                        </div>

                        {/* Narrative summary profile */}
                        <div className="space-y-4">
                          <span className="font-mono text-[9px] text-slate-500 block uppercase tracking-wider">STRATEGIC SYNOPSIS EXCERPT:</span>
                          <p className="font-sans text-slate-300 font-light text-xs sm:text-sm leading-relaxed max-w-xl">
                            {cs.summary}
                          </p>
                        </div>
                      </div>

                      {/* Disclaimers list footer */}
                      <div className="border-t border-slate-900/60 pt-4 mt-8 flex flex-wrap justify-between items-center text-[10px] font-mono text-slate-500">
                        <span>CODENAME PROTOCOL: CL-118A</span>
                        <span>"REVENUE PATHWAYS PROTECTED"</span>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

          </div>

        </div>
      </section>
        </>
      )}

      {/* 10. CONTACT INFO AREA (DESKTOP ELEGANT FOOTER WITH FULL RETRAINED COORDINATES) */}
      <section id="contact" className="relative py-28 border-t border-gold/15 bg-[#03060d]">
        
        {/* Night dynamic high-contrast abstract backdrop map vectors */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none overflow-hidden">
          <svg className="w-full h-full" viewBox="0 0 1400 800" fill="none">
            <g stroke="rgba(197,168,128,0.15)">
              <line x1="100" y1="100" x2="1300" y2="700" strokeWidth="0.5" />
              <line x1="1300" y1="100" x2="100" y2="700" strokeWidth="0.5" />
              <circle cx="700" cy="400" r="200" strokeWidth="0.8" strokeDasharray="10 5" />
              <circle cx="700" cy="400" r="350" strokeWidth="0.5" />
            </g>
          </svg>
        </div>

         <div className="max-w-7xl mx-auto relative z-10 px-4 md:px-8">
          <LineReveal className="mb-16" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left coordinate card info */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="font-mono text-xs tracking-widest text-gold uppercase block mb-3">// COUNSEL DECREE EXCLUSIVITY</span>
                <h2 className="font-serif font-light text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-1.1">
                  Engage <br />
                  <span className="font-serif italic text-gold font-normal">Frontier Light</span>
                </h2>
                <p className="font-sans text-sm text-slate-400 font-light mt-4 leading-relaxed tracking-wide">
                  FLS selectively assesses partnerships with multi-national strategic conglomerates, sovereign entities, and regulatory councils. All inquiries are evaluated with high level confidentiality.
                </p>
              </div>

              {/* Direct Coordinate contact channels */}
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <Globe className="w-5 h-5 text-gold mt-1 flex-shrink-0" />
                  <div>
                    <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block">SECURE EMAIL COORDINATOR</span>
                    <a 
                      href="mailto:contact@frontierlightstrategy.com"
                      className="font-mono text-sm font-bold text-white hover:text-gold transition-colors tracking-wide block mt-1"
                    >
                      contact@frontierlightstrategy.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Shield className="w-5 h-5 text-emerald-400 mt-1 flex-shrink-0" />
                  <div>
                    <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block">TRANSMITTAL KEY</span>
                    <span className="font-mono text-xs text-slate-300 block mt-1 font-semibold">
                      GPG PUBLIC KEY ID: 0x98A4FD2
                    </span>
                  </div>
                </div>
              </div>
                 {/* Right sleek interactive dual-gate editorial portal */}
            <div className="lg:col-span-7 bg-[#050913] border border-gold/15 rounded-lg p-8 md:p-10 brutal-border relative overflow-hidden flex flex-col justify-between min-h-[380px] shadow-[0_10px_35px_rgba(0,0,0,0.5)]">
              {/* Artistic dual exposure double map background vectors */}
              <div className="absolute inset-0 z-0 opacity-15 pointer-events-none">
                <svg className="w-full h-full" viewBox="0 0 400 300" fill="none">
                  <path d="M50 250 C120 150, 280 150, 350 50" stroke="#c5a880" strokeWidth="0.8" strokeDasharray="3 3" />
                  <circle cx="50" cy="250" r="4" fill="#c5a880" />
                  <circle cx="350" cy="50" r="4" fill="#c5a880" />
                  <text x="62" y="253" fill="rgba(197,168,128,0.7)" fontFamily="monospace" fontSize="6">BRUSSELS [50.8°N]</text>
                  <text x="270" y="53" fill="rgba(197,168,128,0.7)" fontFamily="monospace" fontSize="6">LONDON [51.5°N]</text>
                </svg>
              </div>

              <div className="relative z-10 space-y-4">
                <div className="flex items-center space-x-2 text-gold">
                  <Globe className="w-4 h-4 text-gold animate-spin" style={{ animationDuration: "16s" }} />
                  <span className="font-mono text-[9px] tracking-widest uppercase font-bold">// SECURE REGISTRY SECTORS</span>
                </div>
                <h3 className="font-serif font-light text-2xl sm:text-3xl text-white tracking-tight leading-snug">
                  Contact <span className="font-serif italic font-normal text-gold">Frontier</span>
                </h3>
                <p className="font-sans text-xs text-slate-400 font-light leading-relaxed max-w-lg mb-8">
                  We engage selectively and operate under strict confidentiality. Please initialize one of our primary transmittal entry keys below.
                </p>
              </div>

              <div className="relative z-10 mt-8 space-y-5 border-t border-gold/10 pt-5">
                {/* Entrance A: Client */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-4 border-b border-gold/5 gap-4">
                  <div className="space-y-0.5">
                    <span className="font-mono text-[8px] text-slate-500 uppercase tracking-widest font-bold font-bold">REGISTRY PORTAL CELL Alpha</span>
                    <p className="font-serif italic text-sm text-slate-200">I am seeking advisory support</p>
                  </div>
                  <button 
                    onClick={() => { setEngagementTab("client"); setEngagementOpen(true); }}
                    className="px-5 py-2 border border-gold text-gold hover:bg-gold hover:text-space-deep font-mono text-[10px] tracking-widest uppercase transition-all rounded bg-gold/5 font-semibold text-center hover:shadow-[0_0_15px_rgba(197,168,128,0.3)] duration-200"
                    type="button"
                  >
                    [ Client Enquiry ]
                  </button>
                </div>

                {/* Entrance B: Associate */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-4 gap-4">
                  <div className="space-y-0.5">
                    <span className="font-mono text-[8px] text-slate-500 uppercase tracking-widest font-bold font-bold">REGISTRY PORTAL CELL Gamma</span>
                    <p className="font-serif italic text-sm text-slate-200">I am interested in joining the network</p>
                  </div>
                  <button 
                    onClick={() => { setEngagementTab("associate"); setEngagementOpen(true); }}
                    className="px-5 py-2 border border-slate-700 text-slate-300 hover:border-gold hover:text-gold hover:bg-gold/5 font-mono text-[10px] tracking-widest uppercase transition-all rounded bg-slate-900/60 font-semibold text-center duration-200"
                    type="button"
                  >
                    [ Associate Application ]
                  </button>
                </div>
              </div>
            </div>         </div>

          </div>

        </div>

        {/* Global Footer Legal */}
        <div className="border-t border-gold/10 mt-28 pt-8 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-[10px] font-mono text-slate-600 px-4 md:px-8 text-center gap-4">
          <div className="flex flex-col items-center md:items-start space-y-1.5 text-left">
            <span className="font-bold text-slate-400">© 2026 Frontier Light Strategy Ltd. All Rights Reserved.</span>
            <span className="text-slate-500 text-[9px]">Registered Office: Brussels & London. Geopolitical Counsel & Independent Decision Security.</span>
          </div>
          <p className="max-w-md font-sans font-light text-[11px] leading-relaxed select-none">
            "Understanding decisions before they become policy." All strategic analysis material, dossier excerpts, and signals are protected under intellectual trust and statecraft protocols 2023-2026.
          </p>
          <div className="space-x-4">
            <a href="#hero" className="hover:text-gold transition-colors">TOP OF PORTAL</a>
            <span>•</span>
            <span className="text-gold/50 select-none">AES-GUEST SECURITY SESSION</span>
          </div>
        </div>

      </section>

      {/* Secondary portal forms overlays */}
      <SecondaryPages 
        isOpen={engagementOpen} 
        initialTab={engagementTab} 
        onClose={() => setEngagementOpen(false)} 
      />

    </div>
  );
}
