import { useEffect, useRef, useState } from "react";

interface Particle {
  x: number;
  y: number;
  jitterX: number;
  jitterY: number;
  jitterPhase: number;
  size: number;
  layer: number; // 0 (bg), 1 (mid), 2 (fore)
  alpha: number;
  baseAlpha: number;
  speedMultiplier: number;
  filamentIndex: number;
  verticalJitter: number;
  
  // Brand convergence target
  tx: number | null;
  ty: number | null;
}

export function RiverOfIntelligence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const scrollVelocityRef = useRef(0);
  const scrollYRef = useRef(0);
  const mouseRef = useRef({ x: -1000, y: -1000, targetX: -1000, targetY: -1000, active: false });
  const brandPointsRef = useRef<{ x: number; y: number }[]>([]);
  
  // Animation states & timers
  const stateRef = useRef({
    width: 0,
    height: 0,
    time: 0,
    scrollFactor: 1.0,
    slopeFactor: 0.65,
    
    // Wave state (Insight Wave)
    waveX: -500,
    waveActive: false,
    waveTimer: 0,
    
    // Brand moment states
    brandActive: false,
    brandTimer: 10, // start after 10 seconds, then loop every 25s
    brandProgress: 0, // 0 to 1
  });

  // Track scrolling velocity to drive acceleration
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let lastTime = performance.now();
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const currentTime = performance.now();
      const dt = Math.max(1, currentTime - lastTime);
      
      const diff = Math.abs(currentScrollY - lastScrollY);
      const velocity = diff / dt; // pixels per ms
      
      scrollVelocityRef.current = Math.min(velocity * 8, 4.0); // clamp velocity contribution
      scrollYRef.current = currentScrollY;
      
      lastScrollY = currentScrollY;
      lastTime = currentTime;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track mouse coordinates
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouseRef.current.targetX = e.clientX - rect.left;
      mouseRef.current.targetY = e.clientY - rect.top;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove, { passive: true });
      container.addEventListener("mouseleave", handleMouseLeave, { passive: true });
    }

    return () => {
      if (container) {
        container.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, []);

  // Pre-generate offscreen text for secret brand moment
  const generateBrandCoordinates = (w: number, h: number) => {
    const offscreenCanvas = document.createElement("canvas");
    const ctx = offscreenCanvas.getContext("2d");
    if (!ctx) return [];
    
    offscreenCanvas.width = 600;
    offscreenCanvas.height = 120;
    
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, 600, 120);
    
    // Use an elegant, high-contrast serif/sans mix
    ctx.fillStyle = "#FFFFFF";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    
    // Draw two lines of text: "FRONTIER LIGHT" and "STRATEGY"
    ctx.font = "bold 28px sans-serif";
    ctx.fillText("FRONTIER LIGHT", 300, 42);
    
    ctx.font = "italic 24px serif";
    ctx.fillText("STRATEGY", 300, 80);
    
    const imgData = ctx.getImageData(0, 0, 600, 120);
    const data = imgData.data;
    const points: { x: number; y: number }[] = [];
    
    // Sample coordinates of the letters
    for (let y = 0; y < 120; y += 4) {
      for (let x = 0; x < 600; x += 4) {
        const index = (y * 600 + x) * 4;
        const r = data[index];
        if (r > 120) {
          // Normalize coordinates between -0.5 and 0.5
          points.push({
            x: (x - 300) / 600,
            y: (y - 60) / 120,
          });
        }
      }
    }
    
    // Shuffle points to distribute particles randomly among letters
    return points.sort(() => Math.random() - 0.5);
  };

  // Initialize Canvas Particles & Loops
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set high-DPI scaling
    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      
      stateRef.current.width = rect.width;
      stateRef.current.height = rect.height;

      // Re-generate text coordinates based on new size
      const normPoints = generateBrandCoordinates(rect.width, rect.height);
      // Map normalized coordinates to screen scale centered in the hero section
      brandPointsRef.current = normPoints.map(p => ({
        x: rect.width * 0.5 + p.x * Math.min(rect.width * 0.8, 500),
        y: rect.height * 0.45 + p.y * 100,
      }));

      // Initialize particles if empty
      if (particlesRef.current.length === 0) {
        initializeParticles(rect.width, rect.height);
      }
    };

    const initializeParticles = (w: number, h: number) => {
      const count = 1800; // Optimal density for microscopic flow
      const temp: Particle[] = [];
      const numFilaments = 7;

      for (let i = 0; i < count; i++) {
        const layer = Math.random() < 0.15 ? 2 : Math.random() < 0.6 ? 1 : 0;
        
        let size = 0.4;
        let baseAlpha = 0.08;
        let speedMultiplier = 0.15;
        
        if (layer === 1) {
          size = Math.random() * 0.4 + 0.6; // 0.6 - 1.0
          baseAlpha = Math.random() * 0.12 + 0.14; // 0.14 - 0.26
          speedMultiplier = Math.random() * 0.08 + 0.22; // 0.22 - 0.30
        } else if (layer === 2) {
          size = Math.random() * 0.5 + 1.1; // 1.1 - 1.6
          baseAlpha = Math.random() * 0.15 + 0.25; // 0.25 - 0.40
          speedMultiplier = Math.random() * 0.12 + 0.32; // 0.32 - 0.44
        } else {
          // Layer 0 (bg)
          size = Math.random() * 0.3 + 0.2; // 0.2 - 0.5
          baseAlpha = Math.random() * 0.05 + 0.04; // 0.04 - 0.09
          speedMultiplier = Math.random() * 0.05 + 0.08; // 0.08 - 0.13
        }

        temp.push({
          x: Math.random() * w,
          y: Math.random() * h,
          jitterX: 0,
          jitterY: 0,
          jitterPhase: Math.random() * Math.PI * 2,
          size,
          layer,
          alpha: baseAlpha,
          baseAlpha,
          speedMultiplier,
          filamentIndex: Math.floor(Math.random() * numFilaments),
          verticalJitter: (Math.random() - 0.5) * 55, // dispersion width around the flow line
          tx: null,
          ty: null,
        });
      }
      particlesRef.current = temp;
    };

    // Use ResizeObserver for responsive resizing
    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
    });
    resizeObserver.observe(container);

    resizeCanvas();

    // MAIN ANIMATION LOOP
    let animId: number;
    let lastFrameTime = performance.now();

    const render = (now: number) => {
      const dt = now - lastFrameTime;
      lastFrameTime = now;

      // Update system timers
      stateRef.current.time += 0.01;
      const { width, height, time } = stateRef.current;

      // Smooth mouse coordinates dampening
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      // Smoothly decay scroll velocity impact
      scrollVelocityRef.current += (0 - scrollVelocityRef.current) * 0.05;
      
      // Target factors
      const targetScrollFactor = 1.0 + scrollVelocityRef.current * 1.5;
      const targetSlopeFactor = 0.65 + scrollVelocityRef.current * 0.15; // tilt upward on scroll

      stateRef.current.scrollFactor += (targetScrollFactor - stateRef.current.scrollFactor) * 0.1;
      stateRef.current.slopeFactor += (targetSlopeFactor - stateRef.current.slopeFactor) * 0.08;

      const { scrollFactor, slopeFactor } = stateRef.current;

      // 1. CLEAR CANVAS with solid black base (Layer 1)
      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, width, height);

      // 2. AMBIENT GOLD HAZE (Layer 2: very soft, 2-4% opacity)
      // Moving in a slow elliptical path
      const hazeX = width * 0.5 + Math.sin(time * 0.15) * 50;
      const hazeY = height * 0.55 + Math.cos(time * 0.2) * 30;
      const gradient = ctx.createRadialGradient(hazeX, hazeY, 50, hazeX, hazeY, Math.min(width * 0.8, 450));
      gradient.addColorStop(0, "rgba(200, 169, 107, 0.04)");
      gradient.addColorStop(0.5, "rgba(200, 169, 107, 0.015)");
      gradient.addColorStop(1, "rgba(200, 169, 107, 0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // 3. INSIGHT WAVE UPDATE (Layer 4 Highlight Wave)
      // Every 12-20 seconds a wave sweeps left to right
      stateRef.current.waveTimer += dt / 1000;
      if (stateRef.current.waveTimer > 15 && !stateRef.current.waveActive) {
        stateRef.current.waveActive = true;
        stateRef.current.waveX = -150;
      }

      if (stateRef.current.waveActive) {
        // Slow wave progress
        stateRef.current.waveX += dt * 0.16 * scrollFactor;
        if (stateRef.current.waveX > width + 250) {
          stateRef.current.waveActive = false;
          stateRef.current.waveTimer = Math.random() * -5; // reset with randomized delay
        }
      }

      // 4. BRAND MOMENT TIMING (fleeting subconscious alignment)
      stateRef.current.brandTimer -= dt / 1000;
      if (stateRef.current.brandTimer <= 0) {
        if (!stateRef.current.brandActive) {
          stateRef.current.brandActive = true;
          stateRef.current.brandProgress = 0;
        }
      }

      // Manage convergence progression
      if (stateRef.current.brandActive) {
        stateRef.current.brandProgress += dt * 0.00045; // very deliberate 2.2 seconds cycle
        
        // When progress finishes, release
        if (stateRef.current.brandProgress >= 1) {
          stateRef.current.brandActive = false;
          stateRef.current.brandTimer = 22 + Math.random() * 8; // trigger again in 22-30s
          
          // Clear targets
          particlesRef.current.forEach(p => {
            p.tx = null;
            p.ty = null;
          });
        }
      }

      // Interpolation weight for brand text alignment (peaks around 0.45 - 0.65)
      let brandWeight = 0;
      if (stateRef.current.brandActive) {
        const p = stateRef.current.brandProgress;
        if (p < 0.4) {
          // Inbound ease: reach 65% max convergence
          brandWeight = (p / 0.4) * 0.62;
        } else if (p < 0.65) {
          // Sustain readable but mysterious shape
          brandWeight = 0.62;
        } else {
          // Outbound disperse
          brandWeight = Math.max(0, 0.62 * (1 - (p - 0.65) / 0.35));
        }
      }

      // Assign brand target coordinates to a portion of particles if active
      if (stateRef.current.brandActive && brandPointsRef.current.length > 0) {
        const limit = Math.min(brandPointsRef.current.length, 450); // limit affected particles to keep subtle
        for (let i = 0; i < limit; i++) {
          if (particlesRef.current[i]) {
            const pt = brandPointsRef.current[i];
            particlesRef.current[i].tx = pt.x;
            particlesRef.current[i].ty = pt.y;
          }
        }
      }

      // Draw all particles
      const particles = particlesRef.current;
      const numParticles = particles.length;

      for (let i = 0; i < numParticles; i++) {
        const p = particles[i];
        
        // Phase for slow waving
        p.jitterPhase += 0.015;
        
        // Increment x naturally
        const dxBase = (1.1 + p.speedMultiplier) * scrollFactor;
        p.x += dxBase;

        // Wrap particles around borders
        if (p.x > width + 50) {
          p.x = -50;
          p.jitterPhase = Math.random() * Math.PI * 2;
          p.verticalJitter = (Math.random() - 0.5) * 60;
        }

        // Define river diagonal filament path
        // Filament parametric sine-wave
        const offsetPhase = p.filamentIndex * (Math.PI / 3);
        const relativeX = p.x / width;
        
        // Base River flow: flowing from bottom-left to top-right
        const riverBaseY = height * 0.85 - (height * slopeFactor) * relativeX;
        
        // Nested waves (silky flows)
        const wave1 = Math.sin(p.x * 0.0035 + offsetPhase + time * 0.15) * 35;
        const wave2 = Math.cos(p.x * 0.0018 - offsetPhase + time * 0.08) * 15;
        
        let targetY = riverBaseY + wave1 + wave2 + p.verticalJitter;

        // Mouse displacement: gravity repulsion around cursor
        if (mouse.active) {
          const mdx = p.x - mouse.x;
          const mdy = p.y - mouse.y;
          const dist = Math.sqrt(mdx * mdx + mdy * mdy);
          
          if (dist < 160) {
            const force = (1 - dist / 160) * 28;
            // Push away vertically from mouse pointer
            const dirY = mdy >= 0 ? 1 : -1;
            targetY += dirY * force;
          }
        }

        // Apply visual text convergence if applicable
        if (p.tx !== null && p.ty !== null && brandWeight > 0) {
          // Lerp towards targeted letters
          p.y = p.y + (targetY - p.y) * 0.1; // flow momentum
          
          // Blend coordinates
          p.x = p.x + (p.tx - p.x) * brandWeight * 0.06;
          p.y = p.y + (p.ty - p.y) * brandWeight * 0.06;
        } else {
          // Natural drift interpolation
          p.y = p.y + (targetY - p.y) * 0.06;
        }

        // Wave highlight boost calculations
        let alpha = p.baseAlpha;
        let finalSize = p.size;
        
        if (stateRef.current.waveActive) {
          const distanceToWave = Math.abs(p.x - stateRef.current.waveX);
          if (distanceToWave < 180) {
            const factor = Math.max(0, 1 - distanceToWave / 180);
            const easeFactor = factor * factor * (3 - 2 * factor); // smooth step
            
            // Subtly illuminate nearby particles up to 2.5x base opacity
            alpha = p.baseAlpha + (0.55 - p.baseAlpha) * easeFactor * 0.8;
            finalSize = p.size * (1 + easeFactor * 0.45);
          }
        }

        // Draw particle
        ctx.fillStyle = `rgba(200, 169, 107, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, finalSize, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 w-full h-full pointer-events-auto select-none overflow-hidden z-0 bg-[#050505]"
    >
      <canvas 
        ref={canvasRef} 
        className="block w-full h-full mix-blend-screen opacity-90"
      />
    </div>
  );
}
