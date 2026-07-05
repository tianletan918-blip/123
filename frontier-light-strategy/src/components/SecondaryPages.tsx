import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  Check, 
  Upload, 
  Shield, 
  Globe, 
  Building, 
  Users, 
  Lock, 
  FileText, 
  ChevronRight, 
  Sparkles,
  Info
} from "lucide-react";

interface SecondaryPagesProps {
  isOpen: boolean;
  initialTab: "client" | "associate";
  onClose: () => void;
}

export function SecondaryPages({ isOpen, initialTab, onClose }: SecondaryPagesProps) {
  const [activeTab, setActiveTab] = useState<"client" | "associate">(initialTab);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionReceipt, setSubmissionReceipt] = useState<string | null>(null);

  // Sync active tab state with initialTab prop when portal opens or updates
  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setIsSubmitted(false);
      setSubmissionReceipt(null);
    }
  }, [isOpen, initialTab]);

  // Executive quote panel state & dataset
  const [activeQuoteIndex, setActiveQuoteIndex] = useState(0);
  const quotesList = [
    {
      text: "True sovereign intelligence resides not in reacting to policy after its passage, but in deciphering the quiet drafts and silent consensus that shape its trajectory.",
      author: "Frontier Insight Bulletin",
      citation: "Brussels Council Draft, Q2"
    },
    {
      text: "We reconstruct the underlying institutional networks and unspoken policy incentives driving regulatory change, isolating lasting signal from public noise.",
      author: "Operational Dossier Directive",
      citation: "Westminster Security Review"
    },
    {
      text: "National security policies, foreign investment screenings, and green transaction frameworks are not hurdles to avoid, but strategic currents to ride.",
      author: "The Boardroom Posture Report",
      citation: "Global Capital Capitalization Studies"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveQuoteIndex((prev) => (prev + 1) % quotesList.length);
    }, 10000); // Elegant 10 seconds slow cycle
    return () => clearInterval(timer);
  }, [quotesList.length]);

  // Client Form State
  const [clientForm, setClientForm] = useState({
    orgName: "",
    orgType: "Private Company",
    geographicFocus: [] as string[],
    sector: "Energy",
    strategicObjective: "",
    desiredSupport: [] as string[],
    contactName: "",
    contactTitle: "",
    contactEmail: "",
    contactPhone: "",
    confidentialityLevel: "Standard"
  });

  // Associate Form State
  const [associateForm, setAssociateForm] = useState({
    fullName: "",
    nationality: "",
    countryOfResidence: "",
    email: "",
    linkedin: "",
    website: "",
    currentPosition: "",
    currentOrganization: "",
    yearsExperience: "10-15",
    regionsExpertise: [] as string[],
    functionalExpertise: [] as string[],
    professionalBackground: [] as string[],
    languages: [] as string[],
    securityClearance: "None",
    networkStrength: [] as string[],
    areasContribution: "",
    notableExperience: "",
    availability: "Project Based",
    cvFile: null as File | null,
    cvFileName: "",
    addFiles: [] as { name: string; file: File }[],
    agreeConfidentiality: false
  });

  const [languageInput, setLanguageInput] = useState("");

  const handleClientSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate ultra-secure RSA transmission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      const receiptId = "FLS-RSA-" + Math.floor(100000 + Math.random() * 900000);
      setSubmissionReceipt(receiptId);
    }, 2000);
  };

  const handleAssociateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!associateForm.agreeConfidentiality) {
      alert("Please confirm the confidential integrity agreement.");
      return;
    }
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      const receiptId = "FLS-ASN-" + Math.floor(200000 + Math.random() * 900000);
      setSubmissionReceipt(receiptId);
    }, 2200);
  };

  const handleClientGeoToggle = (geo: string) => {
    setClientForm(prev => ({
      ...prev,
      geographicFocus: prev.geographicFocus.includes(geo)
        ? prev.geographicFocus.filter(item => item !== geo)
        : [...prev.geographicFocus, geo]
    }));
  };

  const handleClientSupportToggle = (support: string) => {
    setClientForm(prev => ({
      ...prev,
      desiredSupport: prev.desiredSupport.includes(support)
        ? prev.desiredSupport.filter(item => item !== support)
        : [...prev.desiredSupport, support]
    }));
  };

  const handleAssociateRegionToggle = (reg: string) => {
    setAssociateForm(prev => ({
      ...prev,
      regionsExpertise: prev.regionsExpertise.includes(reg)
        ? prev.regionsExpertise.filter(item => item !== reg)
        : [...prev.regionsExpertise, reg]
    }));
  };

  const handleAssociateFunctionalToggle = (func: string) => {
    setAssociateForm(prev => ({
      ...prev,
      functionalExpertise: prev.functionalExpertise.includes(func)
        ? prev.functionalExpertise.filter(item => item !== func)
        : [...prev.functionalExpertise, func]
    }));
  };

  const handleAssociateBgToggle = (bg: string) => {
    setAssociateForm(prev => ({
      ...prev,
      professionalBackground: prev.professionalBackground.includes(bg)
        ? prev.professionalBackground.filter(item => item !== bg)
        : [...prev.professionalBackground, bg]
    }));
  };

  const handleAssociateNetworkToggle = (net: string) => {
    setAssociateForm(prev => ({
      ...prev,
      networkStrength: prev.networkStrength.includes(net)
        ? prev.networkStrength.filter(item => item !== net)
        : [...prev.networkStrength, net]
    }));
  };

  const handleAddLanguage = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && languageInput.trim()) {
      e.preventDefault();
      if (!associateForm.languages.includes(languageInput.trim())) {
        setAssociateForm(prev => ({
          ...prev,
          languages: [...prev.languages, languageInput.trim()]
        }));
      }
      setLanguageInput("");
    }
  };

  const handleRemoveLanguage = (lang: string) => {
    setAssociateForm(prev => ({
      ...prev,
      languages: prev.languages.filter(l => l !== lang)
    }));
  };

  const handleFileDrop = (e: React.DragEvent, type: "cv" | "additional") => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.size > 20 * 1024 * 1024) {
        alert("File size exceeds 20MB limit.");
        return;
      }
      
      if (type === "cv") {
        setAssociateForm(prev => ({
          ...prev,
          cvFile: file,
          cvFileName: file.name
        }));
      } else {
        setAssociateForm(prev => ({
          ...prev,
          addFiles: [...prev.addFiles, { name: file.name, file }]
        }));
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>, type: "cv" | "additional") => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 20 * 1024 * 1024) {
        alert("File size exceeds 20MB limit.");
        return;
      }

      if (type === "cv") {
        setAssociateForm(prev => ({
          ...prev,
          cvFile: file,
          cvFileName: file.name
        }));
      } else {
        setAssociateForm(prev => ({
          ...prev,
          addFiles: [...prev.addFiles, { name: file.name, file }]
        }));
      }
    }
  };

  const clearForm = () => {
    setIsSubmitted(false);
    setSubmissionReceipt(null);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-[#03060d] overflow-y-auto min-h-screen font-sans text-slate-300"
        id="secondary-portal-root"
      >
        {/* Subtle decorative background grids */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="secGrid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(197,168,128,0.03)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#secGrid)" />
          </svg>
        </div>

        {/* Global Floating Header bar */}
        <header className="sticky top-0 z-40 bg-[#03060d]/90 backdrop-blur-md border-b border-gold/10 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Shield className="w-5 h-5 text-gold" />
            <span className="font-serif italic font-normal text-gold text-lg">Frontier Light Strategy</span>
            <span className="text-[9px] font-mono border border-gold/25 text-[#c5a880] px-2 py-0.5 rounded-sm bg-gold/5 uppercase tracking-widest hidden sm:inline-block">CONFIDENTIAL TRANSMITTAL CHANNEL</span>
          </div>

          <button 
            onClick={onClose}
            className="flex items-center space-x-2 text-slate-400 hover:text-white border border-slate-900 hover:border-gold/30 px-3 py-1.5 rounded transition-all font-mono text-xs tracking-widest uppercase bg-space-deep/40"
            id="close-portal-button"
          >
            <span>Close Portal</span>
            <X className="w-4 h-4" />
          </button>
        </header>

        {/* Core Layout Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-69px)] relative z-10">
          
          {/* Left Column: Interactive Vector Projections & Principles - Sticky on desktop to prevent layout stretching */}
          <div className="lg:col-span-5 bg-radial from-[#091022] to-[#03050b] p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-gold/10 flex flex-col justify-between overflow-x-hidden relative lg:sticky lg:top-[69px] lg:h-[calc(100vh-69px)] lg:overflow-y-auto" id="secondary-left-sidebar">
            <div className="absolute top-0 bottom-0 right-0 w-[1px] bg-gradient-to-b from-transparent via-gold/10 to-transparent" />
            
            {/* Very soft golden light beams background motion - Barely noticeable, extremely slow */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-[0.25]">
              {/* Dynamic slow light beam 1 */}
              <motion.div
                className="absolute -top-[15%] -left-[15%] w-[70%] h-[70%] rounded-full bg-radial from-[#c5a880]/15 via-[#c5a880]/3 to-transparent blur-3xl"
                animate={{
                  x: ["0%", "15%", "-10%", "0%"],
                  y: ["0%", "10%", "20%", "0%"],
                  scale: [1, 1.12, 0.95, 1],
                }}
                transition={{
                  duration: 38,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              {/* Dynamic slow light beam 2 */}
              <motion.div
                className="absolute -bottom-[20%] -right-[15%] w-[80%] h-[80%] rounded-full bg-radial from-[#c5a880]/10 via-[#c5a880]/2 to-transparent blur-3xl"
                animate={{
                  x: ["0%", "-15%", "10%", "0%"],
                  y: ["0%", "-20%", "-10%", "0%"],
                  scale: [1, 1.08, 1.15, 1],
                }}
                transition={{
                  duration: 32,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 3,
                }}
              />
              {/* Extremely slow subtle rotating scanning line */}
              <motion.div
                className="absolute top-[30%] left-[10%] w-[110%] h-[1px] bg-gradient-to-r from-transparent via-[#c5a880]/4 to-transparent blur-xs origin-center"
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 48,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            </div>

            {/* Background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] opacity-20 pointer-events-none">
              <svg className="w-full h-full" viewBox="0 0 400 400" fill="none">
                <circle cx="200" cy="200" r="140" stroke="#c5a880" strokeWidth="0.5" strokeDasharray="5 5" />
                <circle cx="200" cy="200" r="180" stroke="#c5a880" strokeWidth="0.2" />
                <line x1="200" y1="20" x2="200" y2="380" stroke="#c5a880" strokeWidth="0.2" strokeDasharray="2 4" />
                <line x1="20" y1="200" x2="380" y2="200" stroke="#c5a880" strokeWidth="0.2" strokeDasharray="2 4" />
              </svg>
            </div>

            {/* Header copy */}
            <div className="relative z-10 space-y-6">
              <div className="space-y-2">
                <span className="font-mono text-[10px] tracking-widest text-[#c5a880] uppercase block">// PRIMARY CHANNEL DIRECTIVE</span>
                <h1 className="font-serif font-light text-3xl sm:text-4xl text-white tracking-tight leading-tight">
                  Contact <span className="font-serif italic text-gold font-normal">Frontier</span>
                </h1>
              </div>
              <p className="font-sans text-sm text-slate-400 font-light leading-relaxed tracking-wide max-w-md">
                We engage selectively and operate under strict confidentiality. Complete this secure registry to initiate a formal compliance assessment review.
              </p>
            </div>

            {/* DYNAMIC NETWORK PROJECTION GRAPH (LUXURY GEOGRAPHIC VISUALIZATION) */}
            <div className="my-12 relative h-72 border border-gold/15 bg-[#040812]/90 rounded-md p-5 flex flex-col justify-between select-none overflow-hidden" id="luxury-global-network-container">
              <div className="flex justify-between items-center border-b border-gold/10 pb-2.5">
                <div className="flex items-center space-x-2">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                  <span className="font-mono text-[9px] text-gold tracking-widest uppercase font-bold">
                    STRATEGIC CORE: GLOBAL DEPLOYMENT NETWORK
                  </span>
                </div>
                <span className="text-[7.5px] font-mono border border-gold/20 text-[#c5a880]/90 px-1.5 py-0.5 rounded-sm bg-gold/5 uppercase tracking-wider">
                  INSTITUTIONAL NODES
                </span>
              </div>

              {/* Luxury Global SVG Map Projection */}
              <div className="flex-1 relative flex items-center justify-center py-4">
                <svg className="w-full h-full max-h-52" viewBox="0 0 320 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Subtle decorative coordination latitude lines */}
                  <line x1="10" y1="48" x2="310" y2="48" stroke="rgba(197,168,128,0.04)" strokeWidth="0.5" />
                  <line x1="10" y1="80" x2="310" y2="80" stroke="rgba(197,168,128,0.04)" strokeWidth="0.5" />
                  <line x1="10" y1="112" x2="310" y2="112" stroke="rgba(197,168,128,0.04)" strokeWidth="0.5" />

                  <g id="connective-routes">
                    {/* New York <-> London */}
                    <path
                      d="M 50 55 Q 92 35 135 48"
                      stroke="#c5a880"
                      strokeWidth="0.65"
                      strokeOpacity="0.12"
                      fill="none"
                    />
                    <motion.path
                      d="M 50 55 Q 92 35 135 48"
                      stroke="#c5a880"
                      strokeWidth="0.8"
                      strokeOpacity="0.35"
                      fill="none"
                      animate={{ strokeDasharray: ["0, 40", "40, 40", "0, 40"] }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    />

                    {/* New York <-> Brussels */}
                    <path
                      d="M 50 55 Q 102 33 155 56"
                      stroke="#c5a880"
                      strokeWidth="0.5"
                      strokeOpacity="0.08"
                      fill="none"
                    />

                    {/* London <-> Brussels */}
                    <path
                      d="M 135 48 Q 145 50 155 56"
                      stroke="#c5a880"
                      strokeWidth="0.65"
                      strokeOpacity="0.15"
                      fill="none"
                    />
                    <motion.path
                      d="M 135 48 Q 145 50 155 56"
                      stroke="#c5a880"
                      strokeWidth="0.8"
                      strokeOpacity="0.35"
                      fill="none"
                      animate={{ strokeDasharray: ["0, 10", "10, 10", "0, 10"] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    />

                    {/* London <-> Dubai */}
                    <path
                      d="M 135 48 Q 165 52 195 72"
                      stroke="#c5a880"
                      strokeWidth="0.65"
                      strokeOpacity="0.12"
                      fill="none"
                    />
                    <motion.path
                      d="M 135 48 Q 165 52 195 72"
                      stroke="#c5a880"
                      strokeWidth="0.8"
                      strokeOpacity="0.35"
                      fill="none"
                      animate={{ strokeDasharray: ["0, 30", "30, 30", "0, 30"] }}
                      transition={{ duration: 7, repeat: Infinity, ease: "linear", delay: 1 }}
                    />

                    {/* Brussels <-> Dubai */}
                    <path
                      d="M 155 56 Q 175 62 195 72"
                      stroke="#c5a880"
                      strokeWidth="0.65"
                      strokeOpacity="0.12"
                      fill="none"
                    />
                    <motion.path
                      d="M 155 56 Q 175 62 195 72"
                      stroke="#c5a880"
                      strokeWidth="0.8"
                      strokeOpacity="0.35"
                      fill="none"
                      animate={{ strokeDasharray: ["0, 20", "20, 20", "0, 20"] }}
                      transition={{ duration: 6, repeat: Infinity, ease: "linear", delay: 0.5 }}
                    />

                    {/* Dubai <-> Hong Kong */}
                    <path
                      d="M 195 72 Q 225 68 255 76"
                      stroke="#c5a880"
                      strokeWidth="0.65"
                      strokeOpacity="0.12"
                      fill="none"
                    />
                    <motion.path
                      d="M 195 72 Q 225 68 255 76"
                      stroke="#c5a880"
                      strokeWidth="0.8"
                      strokeOpacity="0.35"
                      fill="none"
                      animate={{ strokeDasharray: ["0, 25", "25, 25", "0, 25"] }}
                      transition={{ duration: 6, repeat: Infinity, ease: "linear", delay: 2 }}
                    />

                    {/* Dubai <-> Singapore */}
                    <path
                      d="M 195 72 Q 220 95 245 112"
                      stroke="#c5a880"
                      strokeWidth="0.65"
                      strokeOpacity="0.12"
                      fill="none"
                    />
                    <motion.path
                      d="M 195 72 Q 220 95 245 112"
                      stroke="#c5a880"
                      strokeWidth="0.8"
                      strokeOpacity="0.35"
                      fill="none"
                      animate={{ strokeDasharray: ["0, 30", "30, 30", "0, 30"] }}
                      transition={{ duration: 9, repeat: Infinity, ease: "linear", delay: 3 }}
                    />

                    {/* Hong Kong <-> Singapore */}
                    <path
                      d="M 255 76 Q 252 94 245 112"
                      stroke="#c5a880"
                      strokeWidth="0.65"
                      strokeOpacity="0.12"
                      fill="none"
                    />
                    <motion.path
                      d="M 255 76 Q 252 94 245 112"
                      stroke="#c5a880"
                      strokeWidth="0.8"
                      strokeOpacity="0.35"
                      fill="none"
                      animate={{ strokeDasharray: ["0, 20", "20, 20", "0, 20"] }}
                      transition={{ duration: 5, repeat: Infinity, ease: "linear", delay: 1.5 }}
                    />

                    {/* London <-> Singapore (The Imperial Trunk) */}
                    <path
                      d="M 135 48 Q 190 80 245 112"
                      stroke="#c5a880"
                      strokeWidth="0.65"
                      strokeOpacity="0.1"
                      fill="none"
                    />
                    <motion.path
                      d="M 135 48 Q 190 80 245 112"
                      stroke="#c5a880"
                      strokeWidth="0.8"
                      strokeOpacity="0.3"
                      fill="none"
                      animate={{ strokeDasharray: ["0, 50", "50, 50", "0, 50"] }}
                      transition={{ duration: 11, repeat: Infinity, ease: "linear", delay: 4 }}
                    />

                    {/* New York <-> Singapore/HK Direct routing */}
                    <path
                      d="M 50 55 C 80 110, 180 140, 245 112"
                      stroke="#c5a880"
                      strokeWidth="0.6"
                      strokeOpacity="0.08"
                      fill="none"
                    />
                  </g>

                  {/* Gold Geographic Nodes details */}
                  <g id="geographic-nodes">
                    {/* Node 1: NEW YORK */}
                    <g className="cursor-pointer">
                      <motion.circle
                        cx="50"
                        cy="55"
                        r="5.5"
                        stroke="#c5a880"
                        strokeWidth="0.5"
                        fill="transparent"
                        animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.7, 0.3] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      />
                      <circle cx="50" cy="55" r="2.2" fill="#c5a880" />
                      <text x="50" y="67" fill="#c5a880" fontFamily="sans-serif" fontSize="6" fontWeight="bold" tracking-widest="0.1em" textAnchor="middle" className="uppercase opacity-80">NEW YORK</text>
                      <text x="50" y="72" fill="rgba(197,168,128,0.45)" fontFamily="monospace" fontSize="4.5" textAnchor="middle">40.7° N</text>
                    </g>

                    {/* Node 2: LONDON */}
                    <g className="cursor-pointer">
                      <motion.circle
                        cx="135"
                        cy="48"
                        r="5.5"
                        stroke="#c5a880"
                        strokeWidth="0.5"
                        fill="transparent"
                        animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.7, 0.3] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                      />
                      <circle cx="135" cy="48" r="2.2" fill="#c5a880" />
                      <text x="135" y="38" fill="#c5a880" fontFamily="sans-serif" fontSize="6" fontWeight="bold" tracking-widest="0.1em" textAnchor="middle" className="uppercase opacity-80">LONDON</text>
                      <text x="135" y="43" fill="rgba(197,168,128,0.45)" fontFamily="monospace" fontSize="4.5" textAnchor="middle">51.5° N</text>
                    </g>

                    {/* Node 2B: BRUSSELS */}
                    <g className="cursor-pointer">
                      <motion.circle
                        cx="155"
                        cy="56"
                        r="5.5"
                        stroke="#c5a880"
                        strokeWidth="0.5"
                        fill="transparent"
                        animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.7, 0.3] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
                      />
                      <circle cx="155" cy="56" r="2.2" fill="#c5a880" />
                      <text x="163" y="55" fill="#c5a880" fontFamily="sans-serif" fontSize="6" fontWeight="bold" tracking-widest="0.1em" textAnchor="start" className="uppercase opacity-80">BRUSSELS</text>
                      <text x="163" y="60" fill="rgba(197,168,128,0.45)" fontFamily="monospace" fontSize="4.5" textAnchor="start">50.8° N</text>
                    </g>

                    {/* Node 3: DUBAI */}
                    <g className="cursor-pointer">
                      <motion.circle
                        cx="195"
                        cy="72"
                        r="5.5"
                        stroke="#c5a880"
                        strokeWidth="0.5"
                        fill="transparent"
                        animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.7, 0.3] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.6 }}
                      />
                      <circle cx="195" cy="72" r="2.2" fill="#c5a880" />
                      <text x="203" y="71" fill="#c5a880" fontFamily="sans-serif" fontSize="6" fontWeight="bold" tracking-widest="0.1em" textAnchor="start" className="uppercase opacity-80 font-semibold">DUBAI</text>
                      <text x="203" y="76" fill="rgba(197,168,128,0.45)" fontFamily="monospace" fontSize="4.5" textAnchor="start">25.2° N</text>
                    </g>

                    {/* Node 4: HONG KONG */}
                    <g className="cursor-pointer">
                      <motion.circle
                        cx="255"
                        cy="76"
                        r="5.5"
                        stroke="#c5a880"
                        strokeWidth="0.5"
                        fill="transparent"
                        animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.7, 0.3] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2.4 }}
                      />
                      <circle cx="255" cy="76" r="2.2" fill="#c5a880" />
                      <text x="263" y="75" fill="#c5a880" fontFamily="sans-serif" fontSize="6" fontWeight="bold" tracking-widest="0.1em" textAnchor="start" className="uppercase opacity-80 font-semibold">HONG KONG</text>
                      <text x="263" y="80" fill="rgba(197,168,128,0.45)" fontFamily="monospace" fontSize="4.5" textAnchor="start">22.3° N</text>
                    </g>

                    {/* Node 5: SINGAPORE */}
                    <g className="cursor-pointer">
                      <motion.circle
                        cx="245"
                        cy="112"
                        r="5.5"
                        stroke="#c5a880"
                        strokeWidth="0.5"
                        fill="transparent"
                        animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.7, 0.3] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 3.2 }}
                      />
                      <circle cx="245" cy="112" r="2.2" fill="#c5a880" />
                      <text x="253" y="111" fill="#c5a880" fontFamily="sans-serif" fontSize="6" fontWeight="bold" tracking-widest="0.1em" textAnchor="start" className="uppercase opacity-80 font-semibold">SINGAPORE</text>
                      <text x="253" y="116" fill="rgba(197,168,128,0.45)" fontFamily="monospace" fontSize="4.5" textAnchor="start">1.3° N</text>
                    </g>
                  </g>
                </svg>
              </div>

              <div className="border-t border-gold/5 pt-1.8 flex justify-between text-[7.5px] font-mono text-slate-500 uppercase tracking-widest">
                <span>SECURITY PROTOCOL: FLS-DIRECT-ROUTE</span>
                <span>Active Channels Linked: 6 Global Capital Hubs</span>
              </div>
            </div>

            {/* Executive quote panel */}
            <div className="relative z-10 border-t border-gold/10 pt-8 mt-4 flex flex-col justify-between min-h-[190px]" id="corporate-quote-panel">
              <div>
                <span className="font-mono text-[9px] text-slate-500 tracking-widest uppercase block mb-3">
                  // STRATEGIC BOARD POSITION
                </span>
                
                {/* Editorial Quote Box */}
                <div className="relative overflow-hidden min-h-[110px] flex items-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeQuoteIndex}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 1.2, ease: "easeInOut" }}
                      className="border-l border-gold/40 pl-5 focus:outline-hidden"
                    >
                      <p className="font-serif italic text-sm md:text-[14.5px] text-[#f4e6be] leading-relaxed font-light tracking-wide max-w-sm selection:bg-gold/30">
                        "{quotesList[activeQuoteIndex].text}"
                      </p>
                      <div className="mt-2.5 flex items-center space-x-2">
                        <span className="font-mono text-[8px] text-[#c5a880] uppercase tracking-widest font-semibold">
                          — {quotesList[activeQuoteIndex].author}
                        </span>
                        <span className="text-[8px] text-slate-600 font-mono">|</span>
                        <span className="font-mono text-[8px] text-slate-500 tracking-wider">
                          {quotesList[activeQuoteIndex].citation}
                        </span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Minimalist interactive indicators */}
              <div className="flex items-center space-x-1.5 mt-5">
                {quotesList.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveQuoteIndex(idx)}
                    className={`h-1.5 transition-all duration-300 rounded-full focus:outline-hidden ${
                      activeQuoteIndex === idx ? "w-5 bg-gold" : "w-1.5 bg-slate-800 hover:bg-slate-700"
                    }`}
                    aria-label={`Select statement ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interaction Form Body Container */}
          <div className="lg:col-span-7 bg-[#050914] flex flex-col min-h-full">
            
            {/* Interactive Tab Toggle selectors */}
            <div className="flex border-b border-gold/10" id="form-tab-headers">
              <button
                onClick={() => { setActiveTab("client"); clearForm(); }}
                className={`flex-1 py-5 px-6 font-mono text-xs tracking-widest uppercase border-r border-[#c5a880]/10 flex items-center justify-center space-x-2 transition-all duration-300 focus:outline-hidden ${
                  activeTab === "client" 
                    ? "text-gold bg-[#091022] font-bold border-b-2 border-b-gold" 
                    : "text-slate-500 hover:text-slate-300 bg-[#03060d]/40"
                }`}
                id="tab-client-toggle"
              >
                <Building className="w-3.5 h-3.5" />
                <span>Client Enquiry [ CLIENT ENQUIRY ]</span>
              </button>
              <button
                onClick={() => { setActiveTab("associate"); clearForm(); }}
                className={`flex-1 py-5 px-6 font-mono text-xs tracking-widest uppercase flex items-center justify-center space-x-2 transition-all duration-300 focus:outline-hidden ${
                  activeTab === "associate" 
                    ? "text-gold bg-[#091022] font-bold border-b-2 border-b-gold" 
                    : "text-slate-500 hover:text-slate-300 bg-[#03060d]/40"
                }`}
                id="tab-associate-toggle"
              >
                <Users className="w-3.5 h-3.5" />
                <span>Associate Application [ JOIN NETWORK ]</span>
              </button>
            </div>

            {/* Form body/content rendering viewport */}
            <div className="flex-1 p-6 md:p-10 lg:p-12 max-w-3xl mx-auto w-full relative">
              <AnimatePresence mode="wait">
                
                {isSubmitting ? (
                  <motion.div 
                    key="submitting-state"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="h-96 flex flex-col items-center justify-center text-center space-y-6"
                    id="form-submitting-state"
                  >
                    <div className="relative flex items-center justify-center w-16 h-16">
                      <div className="absolute inset-0 rounded-full border border-gold/20 animate-ping" />
                      <div className="w-12 h-12 rounded-full border-2 border-t-gold border-r-transparent border-l-transparent border-b-gold animate-spin" />
                      <Shield className="absolute w-5 h-5 text-gold" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-mono text-xs text-gold tracking-widest uppercase">ENCRYPTING & TRANSMITTING VIA TARGET LINK</h3>
                      <p className="font-sans text-xs text-slate-500 max-w-sm">Generating ephemeral RSA-4096 envelope. Routing through secure London nodes to preserve absolute confidentiality...</p>
                    </div>
                  </motion.div>
                ) : isSubmitted ? (
                  <motion.div 
                    key="success-state"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="border border-gold/30 glass-panel bg-gradient-to-b from-[#0e172a] to-[#040812] p-8 md:p-10 rounded-md shadow-2xl space-y-6 text-center"
                    id="form-success-state"
                  >
                    <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto mb-3">
                      <Check className="w-6 h-6 text-emerald-400" />
                    </div>

                    <div className="space-y-3">
                      <span className="font-mono text-[9px] text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-sm bg-emerald-500/5 uppercase tracking-wider inline-block">SECURE CONNECTION RESOLVED</span>
                      <h3 className="font-serif text-2xl text-white font-light">Transmission Received</h3>
                      <p className="font-sans text-xs text-slate-400 leading-relaxed max-w-md mx-auto">
                        Your submission has been safely routed through secure lines. An Executive Partner at our Westminster headquarters will evaluate the scope confidentiality guidelines and initiate correspondence.
                      </p>
                    </div>

                    {/* Receipt Dossier Box */}
                    <div className="bg-[#03060d] border border-gold/15 p-4 rounded text-left font-mono text-[11px] space-y-2 max-w-md mx-auto relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 blur-xl pointer-events-none" />
                      <div className="flex border-b border-gold/10 pb-2 mb-2 justify-between">
                        <span className="text-gold font-bold">TRANSMISSION INDEX REPORT</span>
                        <span className="text-slate-500">RSA-ENCRYPTED SHA-256</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-slate-400">
                        <span>Receipt ID:</span>
                        <span className="col-span-2 text-white font-semibold">{submissionReceipt}</span>
                        
                        <span>Origin:</span>
                        <span className="col-span-2 text-slate-300">CONFIDENTIAL WEB GATEWAY</span>
                        
                        <span>Security Level:</span>
                        <span className="col-span-2 text-amber-400 font-bold uppercase">
                          {activeTab === "client" ? clientForm.confidentialityLevel : "HIGHLY SENSITIVE RESUME"}
                        </span>

                        <span>Assigned Office:</span>
                        <span className="col-span-2 text-slate-300">FLS LONDON SECRETARIAT</span>
                      </div>
                    </div>

                    <div className="pt-4 flex justify-center space-x-4">
                      <button 
                        onClick={clearForm}
                        className="px-4 py-2 border border-gold/25 hover:border-gold hover:text-white text-gold font-mono text-[10px] tracking-widest uppercase transition-all rounded bg-gold/5"
                      >
                        Submit another packet
                      </button>
                      <button 
                        onClick={onClose}
                        className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-mono text-[10px] tracking-widest uppercase transition-all rounded"
                      >
                        Return to site
                      </button>
                    </div>
                  </motion.div>
                ) : activeTab === "client" ? (
                  /* CLIENT ENQUIRY FORM */
                  <motion.form 
                    key="client-form"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    onSubmit={handleClientSubmit}
                    className="space-y-8"
                    id="client-advisory-enquiry-form"
                  >
                    <div className="space-y-1">
                      <span className="font-mono text-[10px] text-gold tracking-widest uppercase block">// FORM TYPE: STRATEGIC ENGAGEMENT REQUEST</span>
                      <p className="font-sans text-xs text-slate-400">
                        Please provide a brief overview of your organisation and objectives. A member of our team will review your enquiry confidentially.
                      </p>
                    </div>

                    {/* Section 1: Organisation Context */}
                    <div className="space-y-5 border-t border-gold/10 pt-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-1.5 font-bold">Organization Name *</label>
                          <input 
                            type="text" 
                            required
                            value={clientForm.orgName}
                            onChange={e => setClientForm({...clientForm, orgName: e.target.value})}
                            placeholder="e.g. Sovereign Infrastructure Fund"
                            className="w-full bg-[#03060d] border border-gold/15 hover:border-gold/30 focus:border-gold/60 px-3.5 py-2 text-xs font-sans text-white focus:outline-hidden transition-all rounded-xs"
                          />
                        </div>

                        <div>
                          <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-1.5 font-bold">Organization Type *</label>
                          <select 
                            value={clientForm.orgType}
                            onChange={e => setClientForm({...clientForm, orgType: e.target.value})}
                            className="w-full bg-[#03060d] border border-gold/15 focus:border-gold/60 px-3 py-2 text-xs font-sans text-slate-300 focus:outline-hidden rounded-xs"
                          >
                            <option>Public Company</option>
                            <option>Private Company</option>
                            <option>Investment Fund</option>
                            <option>Family Office</option>
                            <option>Government Entity</option>
                            <option>Trade Association</option>
                            <option>Law Firm</option>
                            <option>Other</option>
                          </select>
                        </div>
                      </div>

                      {/* Geographic focus checkboxes */}
                      <div>
                        <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-2 font-bold">Geographic Focus (Multiple Selection)</label>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {["European Union", "United Kingdom", "North America", "Middle East", "Asia-Pacific", "Global"].map(geo => (
                            <button
                              type="button"
                              key={geo}
                              onClick={() => handleClientGeoToggle(geo)}
                              className={`px-3 py-2 border text-[10px] font-mono text-center rounded-xs transition-all ${
                                clientForm.geographicFocus.includes(geo)
                                  ? "bg-gold/15 border-gold text-gold font-bold"
                                  : "bg-[#03060d]/50 border-slate-900 text-slate-400 hover:border-slate-800"
                              }`}
                            >
                              {geo}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-1.5 font-bold font-bold">Industry Sector *</label>
                          <select 
                            value={clientForm.sector}
                            onChange={e => setClientForm({...clientForm, sector: e.target.value})}
                            className="w-full bg-[#03060d] border border-gold/15 focus:border-gold/60 px-3 py-2 text-xs font-sans text-slate-300 focus:outline-hidden rounded-xs"
                          >
                            <option>Energy</option>
                            <option>Healthcare</option>
                            <option>Financial Services</option>
                            <option>Infrastructure</option>
                            <option>Defence & Security</option>
                            <option>Technology</option>
                            <option>Industrials</option>
                            <option>Other</option>
                          </select>
                        </div>

                        <div>
                          <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-1.5 font-bold">Confidentiality level / Urgency</label>
                          <select 
                            value={clientForm.confidentialityLevel}
                            onChange={e => setClientForm({...clientForm, confidentialityLevel: e.target.value})}
                            className="w-full bg-[#03060d] border border-gold/15 focus:border-gold/60 px-3 py-2 text-xs font-sans text-slate-300 focus:outline-hidden rounded-xs"
                          >
                            <option>Standard</option>
                            <option>Sensitive</option>
                            <option>Highly Sensitive</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Section 2: Strategic Objective Details */}
                    <div className="space-y-4 border-t border-gold/10 pt-6">
                      <div>
                        <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-1.5 font-bold">Strategic Objective Scope *</label>
                        <textarea 
                          rows={4}
                          required
                          value={clientForm.strategicObjective}
                          onChange={e => setClientForm({...clientForm, strategicObjective: e.target.value})}
                          placeholder="Briefly describe your current priorities, challenges, or areas of interest."
                          className="w-full bg-[#03060d] border border-gold/15 hover:border-gold/30 focus:border-gold/60 px-3.5 py-2.5 text-xs font-sans text-white focus:outline-hidden transition-all rounded-xs"
                        />
                      </div>

                      <div>
                        <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-2 font-bold">Desired Advisory Support</label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                          {[
                            "Strategic Intelligence",
                            "Government Affairs",
                            "Stakeholder Mapping",
                            "Regulatory Analysis",
                            "Geopolitical Advisory",
                            "Market Entry Strategy",
                            "Other"
                          ].map(supp => (
                            <button
                              type="button"
                              key={supp}
                              onClick={() => handleClientSupportToggle(supp)}
                              className={`px-3 py-1.5 border text-[10px] font-mono text-center rounded-xs transition-all ${
                                clientForm.desiredSupport.includes(supp)
                                  ? "bg-gold/15 border-gold text-gold font-bold"
                                  : "bg-[#03060d]/50 border-slate-900 text-slate-400 hover:border-slate-800"
                              }`}
                            >
                              {supp}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Section 3: Contact details */}
                    <div className="space-y-5 border-t border-gold/10 pt-6">
                      <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block">// AUTHORISED CORRESPONDENT DETAILS</span>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-1.5 font-bold">Correspondent Name *</label>
                          <input 
                            type="text" 
                            required
                            value={clientForm.contactName}
                            onChange={e => setClientForm({...clientForm, contactName: e.target.value})}
                            placeholder="e.g. Elena Rostova"
                            className="w-full bg-[#03060d] border border-gold/15 hover:border-gold/30 focus:border-gold/60 px-3.5 py-2 text-xs font-sans text-white focus:outline-hidden transition-all rounded-xs"
                          />
                        </div>

                        <div>
                          <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-1.5 font-bold">Principal Title *</label>
                          <input 
                            type="text" 
                            required
                            value={clientForm.contactTitle}
                            onChange={e => setClientForm({...clientForm, contactTitle: e.target.value})}
                            placeholder="e.g. Chief Risk Officer / Legal Counsel"
                            className="w-full bg-[#03060d] border border-gold/15 hover:border-gold/30 focus:border-gold/60 px-3.5 py-2 text-xs font-sans text-white focus:outline-hidden transition-all rounded-xs"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-1.5 font-bold">Secure Email Address *</label>
                          <input 
                            type="email" 
                            required
                            value={clientForm.contactEmail}
                            onChange={e => setClientForm({...clientForm, contactEmail: e.target.value})}
                            placeholder="e.g. e.rostova@protonmail.com"
                            className="w-full bg-[#03060d] border border-gold/15 hover:border-gold/30 focus:border-gold/60 px-3.5 py-2 text-xs font-mono text-white focus:outline-hidden transition-all rounded-xs"
                          />
                        </div>

                        <div>
                          <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-1.5">Direct Voice Line (Optional)</label>
                          <input 
                            type="tel" 
                            value={clientForm.contactPhone}
                            onChange={e => setClientForm({...clientForm, contactPhone: e.target.value})}
                            placeholder="e.g. +44 20 7946 0192"
                            className="w-full bg-[#03060d] border border-gold/15 hover:border-gold/30 focus:border-gold/60 px-3.5 py-2 text-xs font-mono text-white focus:outline-hidden transition-all rounded-xs"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Submitting Buttons row */}
                    <div className="border-t border-gold/10 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="flex items-start space-x-2 text-[10px] text-slate-500 leading-normal max-w-md">
                        <Lock className="w-4 h-4 text-gold/60 mt-0.5 flex-shrink-0" />
                        <span>By transmitting, you confirm this inquiry conforms to the FLS Discretion protocol in accordance with UK GPG-Standard regulations.</span>
                      </div>
                      <button 
                        type="submit"
                        className="px-6 py-3 bg-gold hover:bg-gold-light text-space-deep font-bold font-mono text-xs tracking-widest uppercase transition-all rounded-xs shadow-[0_0_15px_rgba(197,168,128,0.2)] hover:shadow-[0_0_25px_rgba(197,168,128,0.4)] md:self-end"
                        id="submit-client-form-button"
                      >
                        Request Confidential Consultation
                      </button>
                    </div>

                  </motion.form>
                ) : (
                  /* ASSOCIATE APPLICATION FORM */
                  <motion.form 
                    key="associate-form"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    onSubmit={handleAssociateSubmit}
                    className="space-y-8"
                    id="associate-network-form"
                  >
                    <div className="space-y-1">
                      <span className="font-mono text-[10px] text-gold tracking-widest uppercase block">// FORM TYPE: ASSOCIATE NETWORK APPLICATION</span>
                      <p className="font-sans text-xs text-slate-400">
                        Frontier Light Strategy works with a select network of subject matter experts, regional advisers, and strategic practitioners. 
                      </p>
                    </div>

                    {/* Section 1: Personal Information */}
                    <div className="space-y-5 border-t border-gold/10 pt-6">
                      <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block">// PROFILE IDENTIFIER DETAILS</span>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-1.5 font-bold">Full Name *</label>
                          <input 
                            type="text" 
                            required
                            value={associateForm.fullName}
                            onChange={e => setAssociateForm({...associateForm, fullName: e.target.value})}
                            placeholder="e.g. Dr. Arthur Pendleton"
                            className="w-full bg-[#03060d] border border-gold/15 hover:border-gold/30 focus:border-gold/60 px-3.5 py-2 text-xs font-sans text-white focus:outline-hidden transition-all rounded-xs"
                          />
                        </div>

                        <div>
                          <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-1.5 font-bold">Nationality *</label>
                          <input 
                            type="text" 
                            required
                            value={associateForm.nationality}
                            onChange={e => setAssociateForm({...associateForm, nationality: e.target.value})}
                            placeholder="e.g. United Kingdom / France"
                            className="w-full bg-[#03060d] border border-gold/15 hover:border-gold/30 focus:border-gold/60 px-3.5 py-2 text-xs font-sans text-white focus:outline-hidden transition-all rounded-xs"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-1.5 font-bold">Country of Residence *</label>
                          <input 
                            type="text" 
                            required
                            value={associateForm.countryOfResidence}
                            onChange={e => setAssociateForm({...associateForm, countryOfResidence: e.target.value})}
                            placeholder="e.g. Belgium"
                            className="w-full bg-[#03060d] border border-gold/15 hover:border-gold/30 focus:border-gold/60 px-3.5 py-2 text-xs font-sans text-white focus:outline-hidden transition-all rounded-xs"
                          />
                        </div>

                        <div>
                          <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-1.5 font-bold">Email Address *</label>
                          <input 
                            type="email" 
                            required
                            value={associateForm.email}
                            onChange={e => setAssociateForm({...associateForm, email: e.target.value})}
                            placeholder="e.g. a.pendleton@cantab.net"
                            className="w-full bg-[#03060d] border border-gold/15 hover:border-gold/30 focus:border-gold/60 px-3.5 py-2 text-xs font-mono text-white focus:outline-hidden transition-all rounded-xs"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-1.5">LinkedIn Profile Link</label>
                          <input 
                            type="url" 
                            value={associateForm.linkedin}
                            onChange={e => setAssociateForm({...associateForm, linkedin: e.target.value})}
                            placeholder="https://linkedin.com/in/arthur-pendleton"
                            className="w-full bg-[#03060d] border border-gold/15 hover:border-gold/30 focus:border-gold/60 px-3.5 py-2 text-xs font-mono text-white focus:outline-hidden transition-all rounded-xs"
                          />
                        </div>

                        <div>
                          <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-1.5">Personal Website / Curriculum Link</label>
                          <input 
                            type="url" 
                            value={associateForm.website}
                            onChange={e => setAssociateForm({...associateForm, website: e.target.value})}
                            placeholder="e.g. https://arthurpendleton.com"
                            className="w-full bg-[#03060d] border border-gold/15 hover:border-gold/30 focus:border-gold/60 px-3.5 py-2 text-xs font-mono text-white focus:outline-hidden transition-all rounded-xs"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Section 2: Professional Profile */}
                    <div className="space-y-5 border-t border-gold/10 pt-6">
                      <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block">// PROFESSIONAL STATUS SECTORS</span>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-1.5 font-bold">Current Title / Position *</label>
                          <input 
                            type="text" 
                            required
                            value={associateForm.currentPosition}
                            onChange={e => setAssociateForm({...associateForm, currentPosition: e.target.value})}
                            placeholder="e.g. former First Secretary"
                            className="w-full bg-[#03060d] border border-gold/15 hover:border-gold/30 focus:border-gold/60 px-3.5 py-2 text-xs font-sans text-white focus:outline-hidden transition-all rounded-xs"
                          />
                        </div>

                        <div>
                          <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-1.5 font-bold">Current Organization / Affiliation *</label>
                          <input 
                            type="text" 
                            required
                            value={associateForm.currentOrganization}
                            onChange={e => setAssociateForm({...associateForm, currentOrganization: e.target.value})}
                            placeholder="e.g. Independent Secretariat / Council"
                            className="w-full bg-[#03060d] border border-gold/15 hover:border-gold/30 focus:border-gold/60 px-3.5 py-2 text-xs font-sans text-white focus:outline-hidden transition-all rounded-xs"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-1.5 font-bold">Years of Experience *</label>
                          <select 
                            value={associateForm.yearsExperience}
                            onChange={e => setAssociateForm({...associateForm, yearsExperience: e.target.value})}
                            className="w-full bg-[#03060d] border border-gold/15 focus:border-gold/60 px-3 py-2 text-xs font-sans text-slate-300 focus:outline-hidden rounded-xs"
                          >
                            <option>5-10</option>
                            <option>10-15</option>
                            <option>15-20</option>
                            <option>20+</option>
                          </select>
                        </div>

                        <div>
                          <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-1.5 font-bold">Security Clearance History *</label>
                          <select 
                            value={associateForm.securityClearance}
                            onChange={e => setAssociateForm({...associateForm, securityClearance: e.target.value})}
                            className="w-full bg-[#03060d] border border-gold/15 focus:border-gold/60 px-3 py-2 text-xs font-sans text-slate-300 focus:outline-hidden rounded-xs"
                          >
                            <option>None</option>
                            <option>Previous Clearance</option>
                            <option>Current Clearance</option>
                            <option>Prefer Not to Disclose</option>
                          </select>
                        </div>
                      </div>

                      {/* Primary Regions of Expertise */}
                      <div>
                        <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-2 font-bold font-bold">Primary Regions of Expertise (Multiple)</label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {["European Union", "United Kingdom", "North America", "Middle East", "Asia-Pacific", "Africa", "Latin America"].map(reg => (
                            <button
                              type="button"
                              key={reg}
                              onClick={() => handleAssociateRegionToggle(reg)}
                              className={`px-3 py-1.5 border text-[10px] font-mono text-center rounded-sm transition-all ${
                                associateForm.regionsExpertise.includes(reg)
                                  ? "bg-gold/15 border-gold text-gold font-bold"
                                  : "bg-[#03060d]/50 border-slate-900 text-slate-400 hover:border-slate-800"
                              }`}
                            >
                              {reg}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Functional Expertise */}
                      <div>
                        <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-2 font-bold">Functional Expertise Sub-Divisions</label>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {[
                            "Government Affairs",
                            "Public Policy",
                            "Defence & Security",
                            "Energy",
                            "Trade Policy",
                            "Healthcare Policy",
                            "Financial Regulation",
                            "Technology Regulation",
                            "Political Risk",
                            "Strategic Communications"
                          ].map(func => (
                            <button
                              type="button"
                              key={func}
                              onClick={() => handleAssociateFunctionalToggle(func)}
                              className={`px-3 py-1.5 border text-[10px] font-mono text-center rounded-sm transition-all ${
                                associateForm.functionalExpertise.includes(func)
                                  ? "bg-gold/15 border-gold text-gold font-bold"
                                  : "bg-[#03060d]/50 border-slate-900 text-slate-400 hover:border-slate-800"
                              }`}
                            >
                              {func}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Professional background */}
                      <div>
                        <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-2 font-bold">Professional Background Sectors</label>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          ={[
                            "Government",
                            "Diplomacy",
                            "Military",
                            "Regulatory Agency",
                            "Academia",
                            "Consulting",
                            "Law",
                            "Corporate Affairs",
                            "Intelligence Analysis",
                            "Journalism"
                          ].map(bg => (
                            <button
                              type="button"
                              key={bg}
                              onClick={() => handleAssociateBgToggle(bg)}
                              className={`px-3 py-1.5 border text-[10px] font-mono text-center rounded-sm transition-all ${
                                associateForm.professionalBackground.includes(bg)
                                  ? "bg-gold/15 border-gold text-gold font-bold"
                                  : "bg-[#03060d]/50 border-slate-900 text-slate-400 hover:border-slate-800"
                              }`}
                            >
                              {bg}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Dynamic Languages input chips */}
                      <div>
                        <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-1.5 font-bold">Languages Spoken (Press Enter to add)</label>
                        <div className="flex flex-wrap gap-2 p-2 border border-gold/15 bg-[#03060d] rounded-sm">
                          {associateForm.languages.map(lang => (
                            <span key={lang} className="bg-gold/10 border border-gold/25 text-gold text-[10px] font-mono px-2.5 py-0.5 rounded-full flex items-center space-x-1">
                              <span>{lang}</span>
                              <button type="button" onClick={() => handleRemoveLanguage(lang)} className="text-gold/60 hover:text-white font-bold ml-1">×</button>
                            </span>
                          ))}
                          <input 
                            type="text"
                            value={languageInput}
                            onChange={e => setLanguageInput(e.target.value)}
                            onKeyDown={handleAddLanguage}
                            placeholder="Add language..."
                            className="bg-transparent border-0 outline-hidden font-mono text-xs text-white placeholder-slate-600 flex-1 min-w-[120px]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Section 3: Network Strength */}
                    <div className="space-y-4 border-t border-gold/10 pt-6">
                      <div>
                        <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-2 font-bold">
                          Which of the following best describes your professional network strength?
                        </label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                          {[
                            "Government Institutions",
                            "Regulatory Bodies",
                            "Parliamentary Networks",
                            "Industry Associations",
                            "Financial Sector",
                            "Energy Sector",
                            "Defence Community",
                            "Academic Institutions",
                            "International Organisations"
                          ].map(net => (
                            <button
                              type="button"
                              key={net}
                              onClick={() => handleAssociateNetworkToggle(net)}
                              className={`px-3 py-1.5 border text-[10px] font-mono text-center rounded-sm transition-all ${
                                associateForm.networkStrength.includes(net)
                                  ? "bg-gold/15 border-gold text-gold font-bold"
                                  : "bg-[#03060d]/50 border-slate-900 text-slate-400 hover:border-slate-800"
                              }`}
                            >
                              {net}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-1.5 font-bold">Areas of Potential Contribution *</label>
                        <textarea 
                          rows={3}
                          required
                          value={associateForm.areasContribution}
                          onChange={e => setAssociateForm({...associateForm, areasContribution: e.target.value})}
                          placeholder="Describe how your expertise, experience, or network could contribute to Frontier's work."
                          className="w-full bg-[#03060d] border border-gold/15 hover:border-gold/30 focus:border-gold/60 px-3.5 py-2 text-xs font-sans text-white focus:outline-hidden transition-all rounded-xs"
                        />
                      </div>

                      <div>
                        <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-1.5 font-bold font-bold">Notable Engagement Portfolio *</label>
                        <textarea 
                          rows={4}
                          required
                          value={associateForm.notableExperience}
                          onChange={e => setAssociateForm({...associateForm, notableExperience: e.target.value})}
                          placeholder="Please describe relevant engagements, strategic advisory experience, or specialised expertise."
                          className="w-full bg-[#03060d] border border-gold/15 hover:border-gold/30 focus:border-gold/60 px-3.5 py-2.5 text-xs font-sans text-white focus:outline-hidden transition-all rounded-xs"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="font-mono text-[9px] text-slate-400 uppercase tracking-wider block mb-1.5 font-bold">Availabilty / Capacity *</label>
                          <select 
                            value={associateForm.availability}
                            onChange={e => setAssociateForm({...associateForm, availability: e.target.value})}
                            className="w-full bg-[#03060d] border border-gold/15 focus:border-gold/60 px-3 py-2 text-xs font-sans text-slate-300 focus:outline-hidden rounded-xs"
                          >
                            <option>Project Based</option>
                            <option>Retainer Basis</option>
                            <option>Occasional Advisory</option>
                            <option>Full Availability</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Section 4: Document Uploads zones with beautiful details */}
                    <div className="space-y-5 border-t border-gold/10 pt-6">
                      <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block">// SECURE DOSSIER UPLOAD MODULE (MAX 20MB)</span>
                      
                      {/* CV Primary Upload */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div 
                          onDragOver={e => e.preventDefault()}
                          onDrop={e => handleFileDrop(e, "cv")}
                          className="border border-dashed border-gold/25 bg-[#03060d]/40 rounded-md p-6 flex flex-col items-center justify-center text-center transition-all hover:border-gold/50 cursor-pointer relative"
                        >
                          <input 
                            type="file" 
                            id="cv-file-picker"
                            accept=".pdf,.docx,.ppt"
                            onChange={e => handleFileSelect(e, "cv")}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          />
                          <Upload className="w-6 h-6 text-gold/60 mb-2" />
                          <span className="font-mono text-[9px] tracking-widest text-[#c5a880] uppercase block">UPLOAD PRIMARY CV / ENQUIRY PORTFOLIO *</span>
                          <span className="text-[9px] text-slate-500 block mt-1">PDF, DOCX, PPT up to 20MB</span>

                          {associateForm.cvFileName && (
                            <div className="mt-3 py-1 px-2.5 bg-gold/10 border border-gold/20 rounded flex items-center space-x-1.5 text-[10px] text-white">
                              <FileText className="w-3.5 h-3.5 text-gold" />
                              <span className="font-mono truncate max-w-[140px]">{associateForm.cvFileName}</span>
                            </div>
                          )}
                        </div>

                        {/* Additional files */}
                        <div 
                          onDragOver={e => e.preventDefault()}
                          onDrop={e => handleFileDrop(e, "additional")}
                          className="border border-dashed border-slate-900 bg-[#03060d]/20 rounded-md p-6 flex flex-col items-center justify-center text-center transition-all hover:border-slate-800 cursor-pointer relative"
                        >
                          <input 
                            type="file" 
                            id="add-file-picker"
                            multiple
                            accept=".pdf,.docx,.ppt,.txt"
                            onChange={e => handleFileSelect(e, "additional")}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          />
                          <FileText className="w-6 h-6 text-slate-600 mb-2" />
                          <span className="font-mono text-[9px] tracking-widest text-slate-500 uppercase block">ADDITIONAL PUBLICATIONS / BRIEFS</span>
                          <span className="text-[9px] text-slate-600 block mt-1">Research papers, publications, or templates</span>

                          {associateForm.addFiles.length > 0 && (
                            <div className="mt-2 text-[9px] font-mono text-slate-400 text-left w-full space-y-1">
                              {associateForm.addFiles.map((f, i) => (
                                <div key={i} className="truncate">• {f.name}</div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Integrity disclaimer */}
                      <label className="flex items-start space-x-3 cursor-pointer p-4 bg-space-deep/40 rounded border border-slate-900 select-none">
                        <input 
                          type="checkbox"
                          checked={associateForm.agreeConfidentiality}
                          onChange={e => setAssociateForm({...associateForm, agreeConfidentiality: e.target.checked})}
                          className="mt-1 accent-gold"
                        />
                        <span className="font-sans text-[11px] text-slate-400 font-light leading-snug">
                          I understand that all information submitted will be reviewed confidentially. I authorize Frontier Light Strategy to index my professional coordinate indicators for sovereign advisory. *
                        </span>
                      </label>
                    </div>

                    {/* Submit footer buttons row */}
                    <div className="border-t border-gold/10 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="flex items-start space-x-2 text-[10px] text-slate-500 leading-normal max-w-sm">
                        <Shield className="w-4 h-4 text-gold/60 mt-0.5 flex-shrink-0" />
                        <span>This platform registers global security partners. Credentials metadata are securely stored in local enclave servers.</span>
                      </div>
                      <button 
                        type="submit"
                        className="px-6 py-3 bg-gold hover:bg-gold-light text-space-deep font-bold font-mono text-xs tracking-widest uppercase transition-all rounded-xs shadow-[0_0_15px_rgba(197,168,128,0.2)] hover:shadow-[0_0_25px_rgba(197,168,128,0.4)] md:self-end"
                        id="submit-associate-form-button"
                      >
                        Submit for Review
                      </button>
                    </div>

                  </motion.form>
                )}
                
              </AnimatePresence>
            </div>

          </div>

        </div>

      </motion.div>
    </AnimatePresence>
  );
}
