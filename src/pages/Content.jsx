import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "./Navbar";

// =========================================================
// PRODUCTION-SAFE IMAGE IMPORT PATH FROM SECURE SRC ASSETS
// =========================================================
import MaghemaProfile from "../assets/Maghema.jpg";

const Content = () => {
  const [navExpanded, setNavExpanded] = useState(false);

  return (
    <div className="w-screen h-screen min-h-screen lg:max-h-screen overflow-x-hidden overflow-y-auto lg:overflow-hidden bg-[#090A10] text-[#F4F4F6] relative font-sans selection:bg-[#D4AF37]/20 selection:text-[#D4AF37]">
      
      {/* Background Atmosphere */}
      <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] bg-[#D4AF37] opacity-[0.01] blur-[100px] sm:blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(#F4F4F6_1px,transparent_1px)] [background-size:40px_40px] sm:[background-size:80px_80px]" />

      {/* TOP DECK TELEMETRY */}
      <header className="w-full absolute lg:fixed top-0 inset-x-0 p-4 sm:p-6 md:p-10 flex justify-between items-center z-40 bg-gradient-to-b from-[#090A10] via-[#090A10]/80 to-transparent pointer-events-none">
        <span className="font-mono text-[9px] tracking-[0.4em] text-[#D4AF37] uppercase pointer-events-auto cursor-pointer">MG // INJECT STAGE</span>
        <span className="font-mono text-[9px] tracking-[0.3em] text-[#8A8C95] opacity-50 uppercase hidden sm:block">TRAJECTORY // 45°_AZIMUTH</span>
      </header>

      {/* 45-DEGREE ROCKET PROPULSION ENGINE */}
      <motion.div
        initial={{ x: "-20vw", y: "80vh", scale: 0.6, opacity: 0 }}
        animate={{ 
          x: ["-20vw", "45vw", "110vw"], 
          y: ["80vh", "30vh", "-20vh"],
          scale: [0.6, 0.9, 0.6],
          opacity: [0, 1, 0]
        }}
        transition={{ duration: 2.8, ease: [0.25, 1, 0.5, 1], delay: 0.2 }}
        className="fixed w-20 h-40 flex flex-col items-center justify-start pointer-events-none z-30 rotate-45 select-none"
      >
        <svg viewBox="0 0 100 150" className="w-full h-auto text-[#D4AF37]" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 10C50 10 30 40 30 80L50 100L70 80C70 40 50 10 50 10Z" stroke="currentColor" strokeWidth="0.8" />
          <circle cx="50" cy="45" r="5" stroke="currentColor" strokeWidth="0.8" />
          <path d="M30 70C20 75 15 90 20 100C25 100 30 90 30 80" stroke="currentColor" strokeWidth="0.8" />
          <path d="M70 70C80 75 85 90 80 100C75 100 70 90 70 80" stroke="currentColor" strokeWidth="0.8" />
          <rect x="42" y="100" width="16" height="4" stroke="currentColor" strokeWidth="0.8" rx="1" />
        </svg>
        <motion.div initial={{ height: 0 }} animate={{ height: 180 }} className="w-[1px] bg-gradient-to-b from-[#D4AF37] to-transparent relative">
          <motion.div animate={{ y: [0, 80], opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.4, ease: "linear" }} className="absolute left-1/2 -translate-x-1/2 w-1 h-1 bg-[#D4AF37] rounded-full shadow-[0_0_6px_#D4AF37]" />
        </motion.div>
      </motion.div>

      {/* MAIN CONTENT AREA */}
      <motion.main 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 pt-24 sm:pt-32 pb-32 sm:pb-44 min-h-[calc(100vh-4rem)] lg:min-h-screen grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center w-full pl-0 sm:pl-4 lg:pl-12"
      >
        {/* LEFT CANVAS */}
        <div className="lg:col-span-7 order-2 lg:order-1 lg:pr-6 z-10 space-y-4 sm:space-y-6 w-full">
          <p className="font-mono text-[9px] sm:text-[10px] tracking-[0.4em] text-[#D4AF37] uppercase mb-1 sm:mb-2">// Mission Overview</p>
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extralight tracking-tight leading-[1.2] lg:leading-[1.15] text-[#F4F4F6]">
            Architecting digital products out of <span className="font-serif italic text-[#D4AF37]">absolute voids</span>.
          </h1>
          
          <p className="text-xs sm:text-sm md:text-base text-[#8A8C95] font-light leading-relaxed max-w-xl pt-1 sm:pt-2 break-words">
            I am a Frontend Developer based in Chennai, India, specializing in building clean, responsive user interfaces. 
            With hands-on internship experience engineering real-time data dashboards, I bridge the gap between complex data and elegant design. 
            I love writing structured, scalable code and crafting smooth digital experiences across the system.
          </p>

          {/* QUICK HUD METRICS FROM REAL CV (Adds instant human touch) */}
          <div className="pt-4 grid grid-cols-2 gap-4 max-w-md font-mono text-[9px] text-[#8A8C95]/50 uppercase select-none">
            <div>
              <span className="text-[#D4AF37] block font-bold">// CORE_ENGINE</span>
              REACT 18 // ANGULAR 
            </div>
            <div>
              <span className="text-[#D4AF37] block font-bold">// LATEST_STATION</span>
              FRONTEND INTERN @ METEOROS
            </div>
          </div>
        </div>

        {/* RIGHT OBSERVATORY */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2 z-10 w-full">
          <div className="relative w-52 h-64 sm:w-64 sm:h-80 md:w-80 md:h-[400px] flex items-center justify-center">
            <div className="absolute inset-[-16px] sm:inset-[-24px] border border-white/[0.015] rounded-full pointer-events-none" />
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 40, ease: "linear" }} className="absolute inset-[-16px] sm:inset-[-24px] border border-dashed border-[#D4AF37]/10 rounded-full pointer-events-none" />
            <div className="absolute -top-1 -left-1 sm:-top-2 sm:-left-2 w-3 h-3 sm:w-4 sm:h-4 border-t-[0.5px] border-l-[0.5px] border-[#D4AF37]/40" />
            <div className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 w-3 h-3 sm:w-4 sm:h-4 border-b-[0.5px] border-r-[0.5px] border-[#D4AF37]/40" />

            <div className="w-full h-full bg-gradient-to-b from-white/[0.03] to-white/[0.01] border border-white/10 relative overflow-hidden group">
              <img 
                src={MaghemaProfile} 
                alt="Maghema Profile Asset"
                className="w-full h-full object-cover opacity-50 mix-blend-luminosity scale-100 lg:group-hover:scale-105 lg:group-hover:opacity-75 transition-all duration-700 ease-[0.16,1,0.3,1]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090A10] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 font-mono text-[7px] sm:text-[8px] tracking-[0.25em] text-[#D4AF37]/50 uppercase">
                [ Profile Object // Spec-01 ]
              </div>
            </div>
          </div>
        </div>
      </motion.main>

      <Navbar navExpanded={navExpanded} setNavExpanded={setNavExpanded} />
    </div>
  );
};

export default Content;