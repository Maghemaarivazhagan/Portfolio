import { motion } from "framer-motion";
import { useEffect } from "react";

const Home = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete?.();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const luxuryEase = [0.16, 1, 0.3, 1];

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        scale: 0.1,
        rotate: -30,
        filter: "blur(20px)",
        transition: { duration: 1.5, ease: [0.76, 0, 0.24, 1] }
      }}
      className="fixed inset-0 flex flex-col items-center justify-center bg-[#090A10] z-50 select-none overflow-hidden"
    >
      {/* Deep Nebula Ambient Glow */}
      <div className="absolute w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-[#D4AF37] opacity-[0.02] blur-[100px] md:blur-[150px] rounded-full pointer-events-none" />

      {/* Stellar Map Horizon Lines */}
      <div className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/[0.03] to-transparent top-1/2 pointer-events-none" />
      <div className="absolute inset-y-0 w-[1px] bg-gradient-to-b from-transparent via-white/[0.03] to-transparent left-1/2 pointer-events-none" />

      {/* ========================================================= */}
      {/* THE CELESTIAL ORBITING SYSTEM (NOW FULLY RESPONSIVE) */}
      {/* ========================================================= */}
      {/* We use scale-75 on mobile (default) and scale-100 on desktop (md:) 
        to ensure the entire galaxy fits inside small screen viewports perfectly.
      */}
      <div className="absolute w-[320px] h-[320px] md:w-[600px] md:h-[600px] scale-75 xs:scale-90 md:scale-100 pointer-events-none flex items-center justify-center">
        
        {/* INNER ORBIT */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
          className="absolute w-28 h-28 md:w-44 md:h-44 rounded-full border border-white/[0.02]"
        >
          <div className="absolute -top-1 left-1/2 w-1.5 h-1.5 md:w-2 md:h-2 bg-[#D4AF37] rounded-full shadow-[0_0_8px_#D4AF37]" />
          <div className="absolute -bottom-0.5 left-1/4 w-0.5 h-0.5 md:w-1 md:h-1 bg-white/40 rounded-full" />
        </motion.div>

        {/* MID-RANGE ORBIT */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
          style={{ rotateX: "45deg", rotateY: "15deg" }}
          className="absolute w-48 h-48 md:w-72 md:h-72 rounded-full border border-dashed border-[#D4AF37]/10"
        >
          <div className="absolute top-8 right-8 md:top-12 md:right-12 w-1.5 h-1.5 md:w-2 md:h-2 border border-[#D4AF37] rotate-45" />
          <div className="absolute bottom-4 left-10 md:bottom-6 md:left-16 w-2 h-2 md:w-3 md:h-3 bg-white/[0.03] border border-white/10 rounded-full" />
        </motion.div>

        {/* THE OUTER ASTEROID BELT */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
          className="absolute w-[260px] h-[260px] md:w-[420px] md:h-[420px] rounded-full"
        >
          <div className="absolute top-0 left-1/2 w-1 h-1 bg-[#D4AF37]/50 rounded-full" />
          <div className="absolute bottom-0 left-1/2 w-1 h-1 bg-white/30 rounded-full" />
          <div className="absolute left-0 top-1/2 w-1.5 h-1.5 border border-[#D4AF37]/30 rounded-full" />
          <div className="absolute right-0 top-1/2 w-1 h-1 bg-white/50 rounded-full" />
          
          <div className="absolute top-1/4 right-2 md:right-8 font-mono text-[6px] md:text-[7px] tracking-widest text-white/10 uppercase">
            [ TRK // TR-40 ]
          </div>
        </motion.div>

        {/* HYPER-OUTER TELEMETRY RING */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
          className="absolute w-[340px] h-[340px] md:w-[560px] md:h-[560px] rounded-full border border-white/[0.01]"
        >
          <div className="absolute top-1/2 -right-1 md:-right-3 w-4 h-4 md:w-6 md:h-6 border border-white/[0.05] rounded-full flex items-center justify-center">
            <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-[#D4AF37] opacity-60 rounded-full shadow-[0_0_10px_#D4AF37]" />
          </div>
        </motion.div>

      </div>
      {/* ========================================================= */}

      {/* SURREAL FLOATING ASTRONAUT */}
      <motion.div
        initial={{ y: 20, rotate: -160, opacity: 0 }}
        animate={{ 
          y: [0, -15, 0],
          rotate: [-160, -165, -160],
          opacity: 0.12 
        }}
        exit={{ 
          y: 400, 
          scale: 0.5,
          rotate: -240,
          opacity: 0,
          transition: { duration: 1.2, ease: luxuryEase } 
        }}
        transition={{
          default: { repeat: Infinity, duration: 8, ease: "easeInOut" },
          opacity: { duration: 2, delay: 0.5 }
        }}
        className="absolute bottom-8 xs:bottom-12 md:bottom-24 left-1/2 -translate-x-1/2 md:translate-x-0 md:left-auto md:right-1/4 w-20 h-20 xs:w-24 xs:h-24 md:w-32 md:h-32 pointer-events-none opacity-40 md:opacity-100 select-none"
      >
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="35" r="15" stroke="#D4AF37" strokeWidth="0.5" />
          <path d="M40 35C40 28 60 28 60 35" stroke="#D4AF37" strokeWidth="0.5" strokeDasharray="2 2" />
          <path d="M38 38C42 42 58 42 62 38" stroke="#D4AF37" strokeWidth="0.5" />
          <rect x="32" y="50" width="36" height="35" rx="4" stroke="#D4AF37" strokeWidth="0.5" />
          <rect x="26" y="53" width="6" height="25" rx="1" stroke="#D4AF37" strokeWidth="0.5" strokeDasharray="1 1" />
          <path d="M50 20C50 10 30 5 10 12" stroke="#D4AF37" strokeWidth="0.4" opacity="0.5" strokeDasharray="2 1" />
          <circle cx="42" cy="58" r="1" fill="#D4AF37" />
          <circle cx="58" cy="72" r="1" fill="#D4AF37" />
        </svg>
      </motion.div>

      {/* MAIN ALIGNMENT CORE */}
      <div className="flex flex-col items-center space-y-4 md:space-y-6 z-10 p-4">

        {/* The Celestial Core System */}
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 flex items-center justify-center">
         
          {/* Top Left Bracket */}
          <motion.div 
            initial={{ x: 6, y: 6, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 0.4 }}
            transition={{ duration: 1.8, ease: luxuryEase, delay: 0.2 }}
            className="absolute top-2 left-2 md:top-4 md:left-4 w-3 h-3 border-t-[0.75px] border-l-[0.75px] border-[#D4AF37]"
          />
          {/* Top Right Bracket */}
          <motion.div 
            initial={{ x: -6, y: 6, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 0.4 }}
            transition={{ duration: 1.8, ease: luxuryEase, delay: 0.2 }}
            className="absolute top-2 right-2 md:top-4 md:right-4 w-3 h-3 border-t-[0.75px] border-r-[0.75px] border-[#D4AF37]"
          />
          {/* Bottom Left Bracket */}
          <motion.div 
            initial={{ x: 6, y: -6, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 0.4 }}
            transition={{ duration: 1.8, ease: luxuryEase, delay: 0.2 }}
            className="absolute bottom-2 left-2 md:bottom-4 md:left-4 w-3 h-3 border-b-[0.75px] border-l-[0.75px] border-[#D4AF37]"
          />
          {/* Bottom Right Bracket */}
          <motion.div 
            initial={{ x: -6, y: -6, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 0.4 }}
            transition={{ duration: 1.8, ease: luxuryEase, delay: 0.2 }}
            className="absolute bottom-2 right-2 md:bottom-4 md:right-4 w-3 h-3 border-b-[0.75px] border-r-[0.75px] border-[#D4AF37]"
          />

          {/* Micro Target Lock Ring */}
          <svg className="absolute w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 -rotate-90 pointer-events-none" viewBox="0 0 100 100">
            <motion.circle
              cx="50"
              cy="50"
              r="28"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="0.5"
              strokeDasharray="4 8"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.3 }}
              transition={{ duration: 2, ease: luxuryEase, delay: 0.5 }}
            />
          </svg>

          {/* Micro Gravitational Sub-Nodes */}
          <div className="absolute inset-5 sm:inset-6 md:inset-8 pointer-events-none opacity-40">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-0.5 bg-white rounded-full" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-0.5 bg-white rounded-full" />
          </div>

          {/* Core Brand Initials with Glitch Flare */}
          <motion.span
            initial={{ opacity: 0, scale: 0.95, filter: "blur(12px)" }}
            animate={{ 
              opacity: 1, 
              scale: 1, 
              filter: "blur(0px)",
              skewX: [0, 0, 40, -30, 0, 0],
              x: [0, 0, -8, 6, 0, 0],
              textShadow: [
                "0 0 0px transparent",
                "0 0 0px transparent",
                "4px 0px 8px #D4AF37",
                "-4px 0px 8px #F4F4F6",
                "0 0 0px transparent",
                "0 0 0px transparent"
              ]
            }}
            transition={{ 
              opacity: { duration: 1.8, ease: luxuryEase, delay: 0.4 },
              scale: { duration: 1.8, ease: luxuryEase, delay: 0.4 },
              filter: { duration: 1.8, ease: luxuryEase, delay: 0.4 },
              default: { repeat: Infinity, repeatDelay: 3, duration: 0.3, ease: "linear", delay: 2.5 }
            }}
            className="text-2xl sm:text-3xl md:text-4xl font-extralight tracking-[0.25em] text-[#F4F4F6] font-sans mr-[-0.25em] z-10 select-none"
          >
            MG
          </motion.span>
        </div>

        {/* Identity Typography Header */}
        <div className="overflow-hidden py-1">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.4, ease: luxuryEase, delay: 0.8 }}
            className="text-xs sm:text-sm md:text-base lg:text-lg font-light text-[#F4F4F6] tracking-[0.5em] uppercase mr-[-0.5em]"
          >
            MAGHEMA
          </motion.h1>
        </div>

      </div>

      {/* Cosmic Navigation Telemetry */}
      <div className="absolute top-4 left-4 sm:top-8 sm:left-8 md:top-16 md:left-16 pointer-events-none">
        <span className="font-mono text-[7px] sm:text-[8px] md:text-[9px] tracking-[0.4em] text-[#8A8C95] opacity-40 uppercase">
          Orbit.Alt // 13.0827° N
        </span>
      </div>
      <div className="absolute bottom-4 right-4 sm:bottom-8 sm:right-8 md:bottom-16 md:right-16 pointer-events-none">
        <span className="font-mono text-[7px] sm:text-[8px] md:text-[9px] tracking-[0.4em] text-[#8A8C95] opacity-40 uppercase">
          Epoch // 2026.4
        </span>
      </div>
    </motion.div>
  );
};

export default Home;