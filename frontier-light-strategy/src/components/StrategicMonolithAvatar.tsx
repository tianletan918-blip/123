import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";

interface StrategicMonolithAvatarProps {
  activeAdvisorIdx: number;
  advisors: Array<{
    id: string;
    name: string;
    role: string;
    location: string;
    coordinates: string;
    image?: string;
  }>;
}

export function StrategicMonolithAvatar({ activeAdvisorIdx, advisors }: StrategicMonolithAvatarProps) {
  const advisor = advisors[activeAdvisorIdx] || { id: "01", name: "", role: "", location: "", coordinates: "" };
  const [pulseToggler, setPulseToggler] = useState(true);

  // Slow breathing cadence for deep ambient alignment lines
  useEffect(() => {
    const interval = setInterval(() => {
      setPulseToggler((prev) => !prev);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full bg-black flex items-center justify-center overflow-hidden">
      
      {/* 1. SVG Filter Definitions for the Luxury Obsidian + Gold Rim effect */}
      <svg className="hidden">
        <defs>
          <filter id="obsidian-gold-filter" x="-20%" y="-20%" width="140%" height="140%">
            {/* Step 1: Grayscale conversion - isolate values */}
            <feColorMatrix type="matrix" values="
              0.299 0.587 0.114 0 0
              0.299 0.587 0.114 0 0
              0.299 0.587 0.114 0 0
              0     0     0     1 0" result="grayscale" />

            {/* Step 2: Grayscale Boost and High Contrast */}
            <feComponentTransfer in="grayscale" result="highContrast">
              <feFuncR type="linear" slope="2.0" intercept="-0.4" />
              <feFuncG type="linear" slope="2.0" intercept="-0.4" />
              <feFuncB type="linear" slope="2.0" intercept="-0.4" />
            </feComponentTransfer>

            {/* Step 3: Strong blur to disintegrate skin pores, eye pupils and individual identifiers */}
            <feGaussianBlur in="highContrast" stdDeviation="5.5" result="blurred" />

            {/* Step 4: Specular Lighting to construct 3D glossy obsidian surface sheen */}
            <feSpecularLighting in="blurred" specularExponent="34" specularConstant="2.4" surfaceScale="6.5" lightingColor="#FFF4D6" result="specular">
              <feDistantLight azimuth="225" elevation="52" />
            </feSpecularLighting>

            {/* Step 5: Convert the smooth grayscale into dark graphite/obsidian glass tone */}
            <feColorMatrix in="blurred" type="matrix" result="obsidian-base" values="
              0.02 0 0 0 0.012
              0 0.02 0 0 0.015
              0 0 0.03 0 0.022
              0 0 0 1 0" />

            {/* Step 6: Compose glossy sheen directly on top of the deep obsidian base */}
            <feBlend in="specular" in2="obsidian-base" mode="screen" result="sculpted-obsidian" />

            {/* Step 7: Detect outlines and curves for gold metallic edge illumination */}
            <feConvolveMatrix order="3" kernelMatrix="
              -1.5 -1.5 -1.5
              -1.5  12.0 -1.5
              -1.5 -1.5 -1.5" preserveAlpha="true" in="highContrast" result="edges" />

            {/* Step 8: Intensify outlines */}
            <feComponentTransfer in="edges" result="bright-edges">
              <feFuncA type="linear" slope="3.5" />
            </feComponentTransfer>

            {/* Step 9: Map outlines to a high-end gold color (#C8A96B) */}
            <feColorMatrix type="matrix" in="bright-edges" result="gold-tint-edges" values="
              0 0 0 0 0.784
              0 0 0 0 0.663
              0 0 0 0 0.420
              1 0 0 0 0" />

            {/* Step 10: Formulate the Gold edge halo/glow */}
            <feGaussianBlur in="gold-tint-edges" stdDeviation="2.2" result="gold-glow" />

            {/* Step 11: Merge elements together seamlessly */}
            <feMerge>
              <feMergeNode in="sculpted-obsidian" />
              <feMergeNode in="gold-glow" />
              <feMergeNode in="gold-tint-edges" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* 2. Ambient Deep Gold Halo in Background */}
      <div className="absolute w-[300px] h-[300px] rounded-full bg-[#C8A96B]/5 blur-[100px] pointer-events-none select-none z-0" />

      {/* 3. Main Monument Portrait Canvas Container */}
      <div className="relative w-full max-w-[340px] aspect-[4/5] flex items-center justify-center z-15 px-4">
        
        <AnimatePresence mode="wait">
          <motion.div
            key={activeAdvisorIdx}
            className="relative w-full h-full flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* The Monument Arch Frame SVG */}
            <svg 
              viewBox="0 0 400 480" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full select-none"
            >
              {/* Backplate Architectural Circles (extremely subtle 4% opacity) */}
              <g className="opacity-[0.04]" stroke="#C8A96B">
                <circle cx="200" cy="220" r="180" strokeWidth="0.5" />
                <circle cx="200" cy="220" r="120" strokeWidth="0.5" strokeDasharray="3 6" />
              </g>

              {/* Minimal outer frame for the portrait cutout */}
              <rect
                x="59.5"
                y="59.5"
                width="281"
                height="321"
                stroke="#C8A96B"
                strokeWidth="1"
                strokeOpacity="0.15"
                fill="none"
              />

              {/* The Chiseled Obsidian Portrait Block */}
              {advisor.image && (
                <image
                  href={advisor.image}
                  x="60"
                  y="60"
                  width="280"
                  height="320"
                  preserveAspectRatio="xMidYMid slice"
                  filter="url(#obsidian-gold-filter)"
                />
              )}

              {/* Dark inner shadow vignette to integrate image edges */}
              <g className="pointer-events-none">
                <rect x="60" y="60" width="280" height="320" fill="none" stroke="black" strokeWidth="3" className="opacity-80" />
                <rect x="58" y="58" width="284" height="324" fill="none" stroke="#C8A96B" strokeWidth="0.5" className="opacity-25" />
              </g>

              {/* Slow Sweep Laser Alignment Tool (indicates active secure system scan) */}
              <motion.line
                x1="60" y1="0" x2="340" y2="0"
                stroke="#FFEBBF"
                strokeWidth="1"
                strokeOpacity="0.15"
                animate={{ y: [60, 380, 60] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Subtle gold line accent overlay around brackets */}
              <g stroke="#C8A96B" strokeWidth="0.75" className="opacity-30">
                <path d="M 52,70 L 52,52 L 70,52" />
                <path d="M 348,52 L 330,52 M 348,52 L 348,70" />
                <path d="M 52,360 L 52,388 L 70,388" />
                <path d="M 348,360 L 348,388 L 330,388" />
              </g>

              {/* Minimalist modern identifier at bottom */}
              <text x="200" y="425" fill="#C8A96B" fillOpacity="0.45" fontSize="7.5" letterSpacing="5" textAnchor="middle" className="font-mono uppercase font-light">
                PT_AV_{(activeAdvisorIdx + 1).toString().padStart(2, '0')}
              </text>
            </svg>
          </motion.div>
        </AnimatePresence>

      </div>

      {/* Atmospheric vignette bottom soft shadow */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black to-transparent pointer-events-none z-20" />
    </div>
  );
}
