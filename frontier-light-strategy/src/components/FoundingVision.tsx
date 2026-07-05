import { useState } from "react";
import { motion } from "motion/react";

export function FoundingVision() {
  const [hoveredFounder, setHoveredFounder] = useState<"left" | "right" | null>(null);

  // Scroll reveal animation stages
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.25,
      },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: -15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const portraitVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const nameVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.7, delay: 0.4, ease: "easeOut" },
    },
  };

  const bioVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.9, delay: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      id="founding-vision"
      className="relative py-32 md:py-40 bg-[#050505] overflow-hidden px-6 md:px-12 lg:px-24 border-t border-[#C8A96B]/15"
    >
      {/* Editorial Subtle Grid Lines in Background */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none select-none z-0">
        <svg className="w-full h-full text-[#C8A96B]" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
          <defs>
            <pattern id="foundersGrid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#foundersGrid)" />
        </svg>
      </div>

      {/* Gentle center glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#C8A96B]/3 blur-[140px] pointer-events-none select-none z-0" />

      <motion.div
        className="max-w-6xl mx-auto relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-120px" }}
      >
        {/* STAGE 1: Editorial Header Block */}
        <motion.div variants={titleVariants} className="mb-24 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
            <span className="w-1.5 h-1.5 bg-[#C8A96B]/80 rounded-full" />
            <span className="font-mono text-[9px] tracking-[0.35em] text-[#C8A96B] uppercase font-bold">
              Institutional Leadership
            </span>
          </div>
          <h2 className="font-serif font-light text-4xl md:text-5xl lg:text-6xl text-white tracking-tight leading-tight">
            Co-Founders
          </h2>
          <p className="mt-4 max-w-2xl font-sans text-sm md:text-base text-slate-400 font-light leading-relaxed tracking-wide">
            Leadership shaped by international business, long-term capital stewardship, and cross-border strategic insight.
          </p>
          <div className="w-full h-[1px] bg-gradient-to-r from-[#C8A96B]/20 via-[#C8A96B]/5 to-transparent mt-8" />
        </motion.div>

        {/* TWO COLUMN EDITORIAL COMPOSITION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* LEFT COLUMN: Hayat O. */}
          <div
            className="flex flex-col space-y-8"
            onMouseEnter={() => setHoveredFounder("left")}
            onMouseLeave={() => setHoveredFounder(null)}
          >
            {/* STAGE 2: Geometric SVG Monochrome Silhouette */}
            <motion.div
              variants={portraitVariants}
              className="relative aspect-[3/4] w-full bg-[#080808] border border-[#C8A96B]/10 overflow-hidden flex items-center justify-center rounded-sm transition-colors duration-500 hover:border-[#C8A96B]/25"
            >
              {/* Architectural Framing Circles in Portrait */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.06] z-0">
                <div className="w-[85%] h-[85%] rounded-full border border-[#C8A96B] border-dashed" />
                <div className="absolute w-[60%] h-[60%] rounded-full border border-[#C8A96B]" />
              </div>

              {/* Refined Geometric Vector Silhouette */}
              <svg
                viewBox="0 0 300 400"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full object-cover z-10"
              >
                <defs>
                  {/* Subtle specular lighting glow for obsidian effect */}
                  <filter id="hayat-glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0.784   0 0 0 0 0.663   0 0 0 0 0.420  0 0 0 0.6 0" />
                    <feMerge>
                      <feMergeNode />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <linearGradient id="hayat-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0a0a0a" />
                    <stop offset="50%" stopColor="#141414" />
                    <stop offset="100%" stopColor="#222222" />
                  </linearGradient>
                </defs>

                {/* Vertical and Horizontal alignment guidelines with dynamic pulse */}
                <motion.line 
                  x1="150" y1="20" x2="150" y2="380" 
                  stroke="#C8A96B" strokeWidth="0.5" 
                  animate={{ strokeOpacity: hoveredFounder === "left" ? 0.15 : 0.05 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.line 
                  x1="20" y1="200" x2="280" y2="200" 
                  stroke="#C8A96B" strokeWidth="0.5" 
                  animate={{ strokeOpacity: hoveredFounder === "left" ? 0.15 : 0.05 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Slowly rotating background constellation/coordinate grid */}
                <motion.g
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 80, ease: "linear" }}
                  style={{ transformOrigin: "150px 200px" }}
                  className="opacity-20"
                >
                  <circle cx="150" cy="200" r="110" stroke="#C8A96B" strokeWidth="0.25" strokeDasharray="2,8" />
                  <circle cx="150" cy="200" r="130" stroke="#C8A96B" strokeWidth="0.25" strokeDasharray="4,12" />
                  <line x1="150" y1="70" x2="150" y2="330" stroke="#C8A96B" strokeWidth="0.25" strokeDasharray="1,5" />
                  <line x1="20" y1="200" x2="280" y2="200" stroke="#C8A96B" strokeWidth="0.25" strokeDasharray="1,5" />
                </motion.g>

                {/* Silhouette paths for elegant feminine profile (Hayat O. - Faceted Architectural Bust) */}
                <g filter={hoveredFounder === "left" ? "url(#hayat-glow)" : undefined}>
                  {/* Torso Base shadow pillar */}
                  <path
                    d="M80 340 L150 240 L220 340 Z"
                    fill="url(#hayat-grad)"
                    stroke="#C8A96B"
                    strokeWidth="0.75"
                    strokeOpacity={hoveredFounder === "left" ? "0.3" : "0.1"}
                    className="transition-all duration-500"
                  />
                  {/* Left shoulder/chest plane */}
                  <path
                    d="M80 340 L150 240 L110 340 Z"
                    fill="#0d0d0d"
                    stroke="#C8A96B"
                    strokeWidth="1"
                    strokeOpacity={hoveredFounder === "left" ? "0.6" : "0.25"}
                    className="transition-all duration-500"
                  />
                  {/* Right shoulder/chest plane */}
                  <path
                    d="M150 240 L220 340 L190 340 Z"
                    fill="#161616"
                    stroke="#C8A96B"
                    strokeWidth="1"
                    strokeOpacity={hoveredFounder === "left" ? "0.4" : "0.15"}
                    className="transition-all duration-500"
                  />
                  {/* Center torso monolith plane */}
                  <path
                    d="M110 340 L150 240 L190 340 Z"
                    fill="url(#hayat-grad)"
                    stroke="#C8A96B"
                    strokeWidth="1"
                    strokeOpacity={hoveredFounder === "left" ? "0.8" : "0.3"}
                    className="transition-all duration-500"
                  />
                  {/* Neck column */}
                  <path
                    d="M135 250 L135 200 L165 200 L165 250 Z"
                    fill="#1a1a1a"
                    stroke="#C8A96B"
                    strokeWidth="1"
                    strokeOpacity={hoveredFounder === "left" ? "0.5" : "0.2"}
                    className="transition-all duration-500"
                  />
                  {/* Left face facet */}
                  <path
                    d="M115 150 L150 90 L150 170 Z"
                    fill="#121212"
                    stroke="#C8A96B"
                    strokeWidth="1"
                    strokeOpacity={hoveredFounder === "left" ? "0.7" : "0.3"}
                    className="transition-all duration-500"
                  />
                  {/* Right face facet */}
                  <path
                    d="M150 90 L185 150 L150 170 Z"
                    fill="#1c1c1c"
                    stroke="#C8A96B"
                    strokeWidth="1"
                    strokeOpacity={hoveredFounder === "left" ? "0.5" : "0.2"}
                    className="transition-all duration-500"
                  />
                  {/* Lower jaw/chin facet */}
                  <path
                    d="M115 150 L150 170 L150 210 Z"
                    fill="#242424"
                    stroke="#C8A96B"
                    strokeWidth="1"
                    strokeOpacity={hoveredFounder === "left" ? "0.9" : "0.4"}
                    className="transition-all duration-500"
                  />
                  {/* Back head/occipital facet */}
                  <path
                    d="M150 170 L185 150 L165 210 L150 210 Z"
                    fill="#0f0f0f"
                    stroke="#C8A96B"
                    strokeWidth="1"
                    strokeOpacity={hoveredFounder === "left" ? "0.4" : "0.15"}
                    className="transition-all duration-500"
                  />
                  {/* Top crown facet */}
                  <path
                    d="M150 90 L135 120 L150 135 L165 120 Z"
                    fill="#2a2a2a"
                    stroke="#C8A96B"
                    strokeWidth="1.2"
                    strokeOpacity={hoveredFounder === "left" ? "0.85" : "0.35"}
                    className="transition-all duration-500"
                  />

                  {/* Elegant Orbital Rings rotating slowly around the head center */}
                  <motion.ellipse
                    cx="150"
                    cy="150"
                    rx="85"
                    ry="35"
                    stroke="#C8A96B"
                    strokeWidth="0.5"
                    strokeOpacity={hoveredFounder === "left" ? "0.4" : "0.1"}
                    strokeDasharray="6,12"
                    animate={{ rotate: -360 }}
                    transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                    style={{ transformOrigin: "150px 150px" }}
                  />
                  <motion.ellipse
                    cx="150"
                    cy="150"
                    rx="60"
                    ry="25"
                    stroke="#C8A96B"
                    strokeWidth="0.5"
                    strokeOpacity={hoveredFounder === "left" ? "0.3" : "0.08"}
                    strokeDasharray="4,6"
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
                    style={{ transformOrigin: "150px 150px" }}
                  />

                  {/* Dynamic hovering focus ticks near face area */}
                  <motion.path
                    d="M100 130 L100 120 L110 120"
                    stroke="#C8A96B"
                    strokeWidth="0.75"
                    strokeOpacity={hoveredFounder === "left" ? "0.8" : "0.2"}
                    animate={{ x: hoveredFounder === "left" ? -5 : 0, y: hoveredFounder === "left" ? -5 : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                  <motion.path
                    d="M200 130 L200 120 L190 120"
                    stroke="#C8A96B"
                    strokeWidth="0.75"
                    strokeOpacity={hoveredFounder === "left" ? "0.8" : "0.2"}
                    animate={{ x: hoveredFounder === "left" ? 5 : 0, y: hoveredFounder === "left" ? -5 : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </g>
              </svg>

              {/* Secure scan lines indicator */}
              <div className="absolute top-4 right-4 font-mono text-[7px] text-[#C8A96B]/40 tracking-wider">
                REF_NO // 01 // SA
              </div>
            </motion.div>

            {/* STAGE 3: Identity Info */}
            <motion.div variants={nameVariants} className="space-y-4">
              <div className="flex items-baseline justify-between border-b border-[#C8A96B]/10 pb-3">
                <div className="space-y-1">
                  <span className="font-mono text-[9px] text-[#C8A96B] tracking-[0.2em] uppercase font-bold block">
                    Saudi Arabia // Co-Founder
                  </span>
                  <h3 className="font-serif text-3xl text-white font-light tracking-wide transition-colors duration-300">
                    Hayat O.
                  </h3>
                </div>
                <span className="font-mono text-[10px] text-slate-500 tracking-wider">
                  BEIRUT
                </span>
              </div>

              {/* Animated Expansion Underline */}
              <div className="relative h-[1.5px] w-full bg-[#C8A96B]/5 overflow-hidden">
                <motion.div
                  className="absolute top-0 left-0 h-full bg-[#C8A96B]"
                  initial={{ width: "0%" }}
                  animate={{ width: hoveredFounder === "left" ? "100%" : "0%" }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                />
              </div>
            </motion.div>

            {/* STAGE 4: Detailed Professional Profile */}
            <motion.div variants={bioVariants} className="space-y-6">
              <div className="space-y-3">
                <span className="font-mono text-[8px] text-slate-500 tracking-[0.2em] uppercase block">
                  Background
                </span>
                <p className="font-sans text-xs sm:text-[13px] leading-relaxed text-slate-300 font-light tracking-wide">
                  Second-generation member of a leading international business family. Experienced in international corporate governance and long-term strategic investment.
                </p>
              </div>

              {/* Revealed Detailed Bio on Hover */}
              <div className="overflow-hidden transition-all duration-300">
                <motion.div
                  animate={{ opacity: hoveredFounder === "left" ? 1 : 0.75 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <span className="font-mono text-[8px] text-slate-500 tracking-[0.2em] uppercase block">
                      Professional Experience
                    </span>
                    <p className="font-sans text-xs leading-relaxed text-slate-400 font-light">
                      Served on the boards of multiple international companies. Extensive experience in governance, institutional oversight and strategic decision-making across global markets.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <span className="font-mono text-[8px] text-slate-500 tracking-[0.2em] uppercase block">
                      Education
                    </span>
                    <span className="font-sans text-xs text-slate-300 font-light">
                      American University of Beirut
                    </span>
                  </div>

                  <div className="pt-2">
                    <span className="font-mono text-[8px] text-slate-500 tracking-[0.2em] uppercase block mb-2">
                      Focus Areas
                    </span>
                    <div className="flex flex-wrap gap-x-6 gap-y-2">
                      {[
                        "Corporate Governance",
                        "Strategic Investment",
                        "International Business",
                        "Long-Term Capital Stewardship",
                      ].map((tag, i) => (
                        <div key={i} className="flex items-center space-x-2 text-xs text-slate-400 font-light font-sans">
                          <span className="w-1 h-1 bg-[#C8A96B] rounded-full" />
                          <span>{tag}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Tom P. */}
          <div
            className="flex flex-col space-y-8"
            onMouseEnter={() => setHoveredFounder("right")}
            onMouseLeave={() => setHoveredFounder(null)}
          >
            {/* STAGE 2: Geometric SVG Monochrome Silhouette */}
            <motion.div
              variants={portraitVariants}
              className="relative aspect-[3/4] w-full bg-[#080808] border border-[#C8A96B]/10 overflow-hidden flex items-center justify-center rounded-sm transition-colors duration-500 hover:border-[#C8A96B]/25"
            >
              {/* Architectural Framing Circles in Portrait */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.06] z-0">
                <div className="w-[85%] h-[85%] rounded-full border border-[#C8A96B] border-dashed" />
                <div className="absolute w-[60%] h-[60%] rounded-full border border-[#C8A96B]" />
              </div>

              {/* Refined Geometric Vector Silhouette */}
              <svg
                viewBox="0 0 300 400"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full object-cover z-10"
              >
                <defs>
                  {/* Subtle specular lighting glow for obsidian effect */}
                  <filter id="tom-glow" x="-10%" y="-10%" width="120%" height="120%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0.784   0 0 0 0 0.663   0 0 0 0 0.420  0 0 0 0.4 0" />
                    <feMerge>
                      <feMergeNode />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <linearGradient id="tom-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0d0d0d" />
                    <stop offset="50%" stopColor="#141416" />
                    <stop offset="100%" stopColor="#222226" />
                  </linearGradient>
                </defs>

                {/* Vertical and Horizontal alignment guidelines with dynamic pulse */}
                <motion.line 
                  x1="150" y1="20" x2="150" y2="380" 
                  stroke="#C8A96B" strokeWidth="0.5" 
                  animate={{ strokeOpacity: hoveredFounder === "right" ? 0.15 : 0.05 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.line 
                  x1="20" y1="200" x2="280" y2="200" 
                  stroke="#C8A96B" strokeWidth="0.5" 
                  animate={{ strokeOpacity: hoveredFounder === "right" ? 0.15 : 0.05 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Vertical sweeping measurement line (A real architectural scanner line) */}
                <motion.line
                  x1="10"
                  y1="0"
                  x2="290"
                  y2="0"
                  stroke="#C8A96B"
                  strokeWidth="0.75"
                  strokeOpacity={hoveredFounder === "right" ? "0.35" : "0.08"}
                  animate={{ y: [40, 360, 40] }}
                  transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                />

                {/* Slowly rotating rationalist metric grid */}
                <motion.g
                  animate={{ rotate: -360 }}
                  transition={{ repeat: Infinity, duration: 90, ease: "linear" }}
                  style={{ transformOrigin: "150px 200px" }}
                  className="opacity-25"
                >
                  <rect x="50" y="100" width="200" height="200" stroke="#C8A96B" strokeWidth="0.25" strokeDasharray="3,9" />
                  <rect x="80" y="130" width="140" height="140" stroke="#C8A96B" strokeWidth="0.25" strokeDasharray="5,5" />
                  <line x1="50" y1="100" x2="250" y2="300" stroke="#C8A96B" strokeWidth="0.25" strokeDasharray="1,6" />
                  <line x1="250" y1="100" x2="50" y2="300" stroke="#C8A96B" strokeWidth="0.25" strokeDasharray="1,6" />
                </motion.g>

                {/* Silhouette paths for elegant masculine profile (Tom P. - Brutalist Layered Monolithic Bust) */}
                <g filter={hoveredFounder === "right" ? "url(#tom-glow)" : undefined}>
                  {/* Monolithic Torso Base (Faceted Brutalist Granite blocks) */}
                  <polygon
                    points="60,310 125,260 150,270 150,350 70,350"
                    fill="url(#tom-grad)"
                    stroke="#C8A96B"
                    strokeWidth="1"
                    strokeOpacity={hoveredFounder === "right" ? "0.6" : "0.2"}
                    className="transition-all duration-500"
                  />
                  {/* Right Torso/Shoulder Facet */}
                  <polygon
                    points="150,270 175,255 240,310 230,350 150,350"
                    fill="#111114"
                    stroke="#C8A96B"
                    strokeWidth="1"
                    strokeOpacity={hoveredFounder === "right" ? "0.5" : "0.15"}
                    className="transition-all duration-500"
                  />
                  {/* High-contrast Center Torso Splinter/Facet */}
                  <polygon
                    points="110,350 125,260 150,270 150,350"
                    fill="#1c1c20"
                    stroke="#C8A96B"
                    strokeWidth="1.2"
                    strokeOpacity={hoveredFounder === "right" ? "0.8" : "0.3"}
                    className="transition-all duration-500"
                  />
                  {/* Left Shoulder outer wedge */}
                  <polygon
                    points="60,310 125,260 110,350"
                    fill="#08080a"
                    stroke="#C8A96B"
                    strokeWidth="0.75"
                    strokeOpacity={hoveredFounder === "right" ? "0.4" : "0.1"}
                    className="transition-all duration-500"
                  />
                  {/* Right Shoulder outer wedge */}
                  <polygon
                    points="175,255 240,310 230,350"
                    fill="#0a0a0c"
                    stroke="#C8A96B"
                    strokeWidth="0.75"
                    strokeOpacity={hoveredFounder === "right" ? "0.4" : "0.1"}
                    className="transition-all duration-500"
                  />

                  {/* Chiseled Neck Pillar Left */}
                  <polygon
                    points="130,205 150,215 150,270 125,260"
                    fill="#18181c"
                    stroke="#C8A96B"
                    strokeWidth="1"
                    strokeOpacity={hoveredFounder === "right" ? "0.7" : "0.25"}
                    className="transition-all duration-500"
                  />
                  {/* Chiseled Neck Pillar Right */}
                  <polygon
                    points="150,215 170,200 175,255 150,270"
                    fill="#0f0f12"
                    stroke="#C8A96B"
                    strokeWidth="1"
                    strokeOpacity={hoveredFounder === "right" ? "0.6" : "0.2"}
                    className="transition-all duration-500"
                  />

                  {/* Top Head Crown slab/facet */}
                  <polygon
                    points="120,80 180,80 165,115 135,115"
                    fill="#2c2c32"
                    stroke="#C8A96B"
                    strokeWidth="1.2"
                    strokeOpacity={hoveredFounder === "right" ? "0.85" : "0.35"}
                    className="transition-all duration-500"
                  />
                  {/* Head Forehead/Brow facet */}
                  <polygon
                    points="135,115 165,115 160,165 140,165"
                    fill="url(#tom-grad)"
                    stroke="#C8A96B"
                    strokeWidth="1"
                    strokeOpacity={hoveredFounder === "right" ? "0.8" : "0.3"}
                    className="transition-all duration-500"
                  />
                  {/* Jaw/Cheek Left facet */}
                  <polygon
                    points="110,135 135,115 140,165 125,195"
                    fill="#121215"
                    stroke="#C8A96B"
                    strokeWidth="1"
                    strokeOpacity={hoveredFounder === "right" ? "0.6" : "0.2"}
                    className="transition-all duration-500"
                  />
                  {/* Nose/Front Right projection facet */}
                  <polygon
                    points="165,115 190,145 180,185 160,165"
                    fill="#222228"
                    stroke="#C8A96B"
                    strokeWidth="1"
                    strokeOpacity={hoveredFounder === "right" ? "0.75" : "0.25"}
                    className="transition-all duration-500"
                  />
                  {/* Under-jaw / Chin facet */}
                  <polygon
                    points="140,165 160,165 150,215 130,205"
                    fill="#2a2a35"
                    stroke="#C8A96B"
                    strokeWidth="1.5"
                    strokeOpacity={hoveredFounder === "right" ? "0.9" : "0.4"}
                    className="transition-all duration-500"
                  />
                  {/* Back Temporal head facet */}
                  <polygon
                    points="110,135 125,195 130,205 135,115"
                    fill="#08080a"
                    stroke="#C8A96B"
                    strokeWidth="1"
                    strokeOpacity={hoveredFounder === "right" ? "0.4" : "0.15"}
                    className="transition-all duration-500"
                  />

                  {/* Concentric Rotating Gold Squares */}
                  <motion.rect
                    x="115"
                    y="145"
                    width="70"
                    height="70"
                    stroke="#C8A96B"
                    strokeWidth="0.5"
                    strokeOpacity={hoveredFounder === "right" ? "0.4" : "0.1"}
                    strokeDasharray="4,8"
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
                    style={{ transformOrigin: "150px 180px" }}
                  />
                  <motion.rect
                    x="130"
                    y="160"
                    width="40"
                    height="40"
                    stroke="#C8A96B"
                    strokeWidth="0.5"
                    strokeOpacity={hoveredFounder === "right" ? "0.3" : "0.08"}
                    strokeDasharray="2,4"
                    animate={{ rotate: -360 }}
                    transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                    style={{ transformOrigin: "150px 180px" }}
                  />

                  {/* Modernist Alignment bracket ticks */}
                  <motion.path
                    d="M100 250 L100 260 L110 260"
                    stroke="#C8A96B"
                    strokeWidth="0.75"
                    strokeOpacity={hoveredFounder === "right" ? "0.8" : "0.2"}
                    animate={{ x: hoveredFounder === "right" ? -5 : 0, y: hoveredFounder === "right" ? 5 : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                  <motion.path
                    d="M200 250 L200 260 L190 260"
                    stroke="#C8A96B"
                    strokeWidth="0.75"
                    strokeOpacity={hoveredFounder === "right" ? "0.8" : "0.2"}
                    animate={{ x: hoveredFounder === "right" ? 5 : 0, y: hoveredFounder === "right" ? 5 : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </g>
              </svg>

              {/* Secure scan lines indicator */}
              <div className="absolute top-4 right-4 font-mono text-[7px] text-[#C8A96B]/40 tracking-wider">
                REF_NO // 02 // SE
              </div>
            </motion.div>

            {/* STAGE 3: Identity Info */}
            <motion.div variants={nameVariants} className="space-y-4">
              <div className="flex items-baseline justify-between border-b border-[#C8A96B]/10 pb-3">
                <div className="space-y-1">
                  <span className="font-mono text-[9px] text-[#C8A96B] tracking-[0.2em] uppercase font-bold block">
                    Sweden // Co-Founder
                  </span>
                  <h3 className="font-serif text-3xl text-white font-light tracking-wide transition-colors duration-300">
                    Tom P.
                  </h3>
                </div>
                <span className="font-mono text-[10px] text-slate-500 tracking-wider">
                  STOCKHOLM
                </span>
              </div>

              {/* Animated Expansion Underline */}
              <div className="relative h-[1.5px] w-full bg-[#C8A96B]/5 overflow-hidden">
                <motion.div
                  className="absolute top-0 left-0 h-full bg-[#C8A96B]"
                  initial={{ width: "0%" }}
                  animate={{ width: hoveredFounder === "right" ? "100%" : "0%" }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                />
              </div>
            </motion.div>

            {/* STAGE 4: Detailed Professional Profile */}
            <motion.div variants={bioVariants} className="space-y-6">
              <div className="space-y-3">
                <span className="font-mono text-[8px] text-slate-500 tracking-[0.2em] uppercase block">
                  Background
                </span>
                <p className="font-sans text-xs sm:text-[13px] leading-relaxed text-slate-300 font-light tracking-wide">
                  Member of a prominent European entrepreneurial family. Built an independent career in film production while maintaining a long-term investment perspective.
                </p>
              </div>

              {/* Revealed Detailed Bio on Hover */}
              <div className="overflow-hidden transition-all duration-300">
                <motion.div
                  animate={{ opacity: hoveredFounder === "right" ? 1 : 0.75 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <span className="font-mono text-[8px] text-slate-500 tracking-[0.2em] uppercase block">
                      Professional Experience
                    </span>
                    <p className="font-sans text-xs leading-relaxed text-slate-400 font-light">
                      Film producer and long-term investor. Experience combining creative industries with multigenerational capital stewardship.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <span className="font-mono text-[8px] text-slate-500 tracking-[0.2em] uppercase block">
                      Education
                    </span>
                    <span className="font-sans text-xs text-slate-300 font-light">
                      Independent Film Production Studies (Sweden)
                    </span>
                  </div>

                  <div className="pt-2">
                    <span className="font-mono text-[8px] text-slate-500 tracking-[0.2em] uppercase block mb-2">
                      Focus Areas
                    </span>
                    <div className="flex flex-wrap gap-x-6 gap-y-2">
                      {[
                        "Long-Term Investment",
                        "Creative Industries",
                        "Family Enterprise",
                        "Strategic Capital",
                      ].map((tag, i) => (
                        <div key={i} className="flex items-center space-x-2 text-xs text-slate-400 font-light font-sans">
                          <span className="w-1 h-1 bg-[#C8A96B] rounded-full" />
                          <span>{tag}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

        </div>

      </motion.div>
    </section>
  );
}
