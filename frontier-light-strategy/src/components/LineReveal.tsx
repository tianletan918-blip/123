import React from "react";
import { motion } from "motion/react";

interface LineRevealProps {
  className?: string;
  gradient?: boolean;
}

export function LineReveal({ className = "", gradient = true }: LineRevealProps) {
  return (
    <div className={`relative w-full overflow-hidden flex justify-center ${className}`} id="line-reveal-wrapper">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: "100%" }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 1.0, ease: [0.25, 0.1, 0.25, 1.0] }}
        className={`h-[1px] ${
          gradient 
            ? "bg-gradient-to-r from-transparent via-gold/50 to-transparent" 
            : "bg-gold/30"
        }`}
        id="line-reveal-inner"
      />
    </div>
  );
}
