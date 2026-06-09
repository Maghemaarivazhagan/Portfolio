import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

// =========================================================
// PREMIUM STABILIZED SKETCH ENGINE WITH CONTINUOUS COMET ENERGY
// =========================================================
const RotatingCelestialSky = () => {
  const [windowSize, setWindowSize] = useState({ width: 1200, height: 800 });

  useEffect(() => {
    if (typeof window !== "undefined") {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
      const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);

  // Continuous stream parameters mimicking a field of scrolling comet rays
  const cometEnergyPack = [
    { id: 0, duration: 2.2, delay: 0, yOffset: "15%" },
    { id: 1, duration: 1.8, delay: 1.5, yOffset: "40%" },
    { id: 2, duration: 2.6, delay: 0.5, yOffset: "65%" },
    { id: 3, duration: 2.0, delay: 3.0, yOffset: "85%" }
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-[#05060b]">
      {/* SOLID CHALK DUST DEEP BLUR BACKGROUND LAYER */}
      <div className="absolute inset-0 bg-[#05060b]" />
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-white/[0.015] blur-[140px] rounded-full" />

      {/* ========================================================= */}
      {/* THE COMET ENERGY SYSTEM STREAM (HIGH KINETIC FIELDS)       */}
      {/* ========================================================= */}
      {cometEnergyPack.map((comet) => (
        <motion.div
          key={comet.id}
          animate={{ 
            x: [-150, windowSize.width + 150], 
            opacity: [0, 0.7, 0.7, 0] 
          }}
          transition={{ 
            repeat: Infinity, 
            duration: comet.duration, 
            delay: comet.delay, 
            ease: "linear" 
          }}
          className="absolute h-[1px] bg-gradient-to-r from-transparent via-white/25 to-transparent rotate-[-14deg] origin-left"
          style={{ 
            top: comet.yOffset, 
            width: "160px",
            boxShadow: "0 0 8px rgba(255,255,255,0.2)"
          }}
        />
      ))}

      {/* ========================================================= */}
      {/* FIXED POSITION ANCHORS (BALANCED FOR ZERO OFF-SCREEN LOSS) */}
      {/* ========================================================= */}

      {/* 1. LEFT MARGIN: ORBITAL SATURN DRIFT */}
      <motion.div 
        animate={{ y: [0, 14, -14, 0], x: [0, -8, 8, 0], rotate: [0, -4, 4, 0] }}
        transition={{ repeat: Infinity, duration: 14, ease: "easeInOut" }}
        className="absolute top-[22%] left-[6%] w-[62px] h-[48px] text-white/20 opacity-90 z-10 hidden lg:block"
      >
        <svg className="w-full h-full" viewBox="0 0 100 75" fill="none">
          <ellipse cx="50" cy="37.5" rx="23" ry="23" stroke="currentColor" strokeWidth="1.2" fill="rgba(255,255,255,0.01)" />
          <ellipse cx="50" cy="37.5" rx="45" ry="8" stroke="currentColor" strokeWidth="1" fill="rgba(255,255,255,0.02)" />
        </svg>
      </motion.div>

      {/* 2. RIGHT MARGIN: LOCKED BIG GEOMETRIC SHARD STAR */}
      <motion.div 
        animate={{ y: [0, -16, 16, 0], x: [0, 6, -6, 0], rotate: [0, 12, -12, 0] }}
        transition={{ repeat: Infinity, duration: 11, ease: "easeInOut" }}
        className="absolute bottom-[18%] right-[8%] w-[68px] h-[68px] text-white/15 opacity-80 z-10 hidden lg:block"
      >
        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
          <path d="M50 0 L58 35 L95 35 L65 57 L76 95 L50 72 L24 95 L35 57 L5 35 L42 35 Z" stroke="currentColor" strokeWidth="1" fill="rgba(255,255,255,0.01)" />
          <path d="M50 15 L54 38 L80 38 L60 53 L68 78 L50 62 L32 78 L40 53 L20 38 L46 38 Z" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 2" />
        </svg>
      </motion.div>

      {/* 3. UPPER CRESCENT MOON DRIFT */}
      <motion.div 
        animate={{ y: [0, -10, 10, 0], rotate: [0, 8, -8, 0] }}
        transition={{ repeat: Infinity, duration: 16, ease: "easeInOut", delay: 1 }}
        className="absolute top-[16%] right-[22%] w-[32px] h-[38px] text-white/20 z-10 hidden md:block"
      >
        <svg className="w-full h-full" viewBox="0 0 100 120" fill="none">
          <path d="M10,10 C50,10 90,50 90,110 C50,110 10,70 10,10 M10,10 C30,30 30,90 10,110" stroke="currentColor" strokeWidth="1.2" fill="rgba(255,255,255,0.02)" />
        </svg>
      </motion.div>

      {/* 4. MID-LEFT GALAXY MATRIX VORTEX */}
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 45, ease: "linear" }}
        className="absolute bottom-[24%] left-[18%] w-[50px] h-[50px] text-white/15 hidden md:block"
      >
        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
          <path d="M50 50 C65 20, 90 40, 70 70 C50 100, 10 70, 30 40 C45 15, 75 35, 50 50" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
        </svg>
      </motion.div>

      {/* ========================================================= */}
      {/* CORE REVOLUTION LAYER (FOR VELOCITY STARS SYSTEM)         */}
      {/* ========================================================= */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 150, ease: "linear" }}
        style={{ position: "absolute", top: "50%", left: "50%", transformOrigin: "center center", x: "-50%", y: "-50%" }}
        className="w-[180vw] h-[180vw]"
      >
        {/* ROTATING BACKGROUND SHARD DUST ENTITIES */}
        <div className="absolute top-[24%] left-[45%] w-[12px] h-[12px] text-white/20"><svg viewBox="0 0 100 100"><path d="M50,1 L62,35 L98,35 L70,55 L81,89 L50,70 L19,89 Z" stroke="currentColor" strokeWidth="1.5" /></svg></div>
        <div className="absolute top-[48%] right-[32%] w-[14px] h-[14px] text-white/20"><svg viewBox="0 0 100 100"><path d="M50,1 L62,35 L98,35 L70,55 L81,89 L50,70 L19,89 Z" stroke="currentColor" strokeWidth="1.5" /></svg></div>
        <div className="absolute bottom-[40%] left-[34%] w-[11px] h-[11px] text-white/15"><svg viewBox="0 0 100 100"><path d="M50,1 L62,35 L98,35 L70,55 L81,89 L50,70 L19,89 Z" stroke="currentColor" strokeWidth="1.5" /></svg></div>

        <div className="absolute top-[35%] right-[35%] w-[4px] h-[4px] border border-white/40 rounded-full" />
        <div className="absolute bottom-[35%] left-[40%] w-[3px] h-[3px] bg-white/30 rounded-full" />
      </motion.div>
    </div>
  );
};

const Education = () => {
  const navigate = useNavigate();
  const [navExpanded, setNavExpanded] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const educationLedger = [
    {
      id: 0,
      degree: "B.E in Computer Science",
      institution: "Vivekanandha College of Technology for Women",
      location: "Namakkal, Tamil Nadu",
      period: "2022 – 2026",
      metrics: "CGPA: 8.40 / 10.00",
      spec: "SYS // ACADEMIC_STRATA_01"
    },
    {
      id: 1,
      degree: "Secondary School Certificate",
      institution: "SRV Girls Higher Secondary School",
      location: "Rasipuram, Tamil Nadu",
      period: "2019 – 2020",
      metrics: "SCORE: 87.00%",
      spec: "SYS // ACADEMIC_STRATA_02"
    },
    {
      id: 2,
      degree: "Higher Secondary Education",
      institution: "Government Higher Secondary School",
      location: "Namakkal, Tamil Nadu",
      period: "2021 – 2022",
      metrics: "SCORE: 82.00%",
      spec: "SYS // ACADEMIC_STRATA_03"
    }
  ];

  return (
    <div className="w-screen h-screen min-h-screen lg:max-h-screen overflow-x-hidden overflow-y-auto lg:overflow-hidden bg-[#05060b] text-[#F4F4F6] relative font-sans p-4 sm:p-6 md:p-12 lg:px-20 lg:py-16 selection:bg-white/10 selection:text-white">
      <RotatingCelestialSky />

      {/* HEADER NAVIGATION HUD GATES */}
      <header className="w-full absolute lg:fixed top-0 inset-x-0 p-4 sm:p-6 md:p-10 flex justify-between items-center z-50">
        <button 
          onClick={() => navigate("/")} 
          className="font-mono text-[9px] tracking-[0.4em] text-[#8A8C95] hover:text-white uppercase transition-colors relative z-50"
        >
          ← ESCAPE // CORE_MATRIX
        </button>
        <span className="font-mono text-[9px] tracking-[0.3em] text-white/20 uppercase font-bold hidden sm:block">
          ACADEMIC_MATRIX // <span className="text-white/40">TRACKS // 2020 - 2026</span>
        </span>
      </header>

      {/* MASTER PLATFORM STAGE CONTAINER (Strict Single-Page Viewport Lock on desktops) */}
      <div className="w-full h-full min-h-[calc(100vh-4rem)] lg:min-h-0 flex flex-col justify-center items-center relative z-10 max-w-4xl mx-auto pt-16 sm:pt-20 md:pt-24 lg:pt-0 pb-12 lg:pb-0 pl-0 sm:pl-4 md:pl-8 lg:pl-16">
        <div className="w-full flex flex-col justify-between h-auto py-4">
          
          {/* TITLE LAYER FRAME HEADER */}
          <div className="mb-8 sm:mb-12 lg:mb-16 border-b border-white/[0.04] pb-4 sm:pb-6 relative">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-1 h-1 bg-white/40 rounded-sm shadow-[0_0_6px_rgba(255,255,255,0.2)]" />
              <p className="font-mono text-[8px] tracking-[0.5em] text-white/40 uppercase font-bold">// EDUCATION STRATA LOG</p>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extralight tracking-tight text-white leading-none">
              Academic <span className="font-serif italic text-white/60">Strata</span>
            </h1>
          </div>

          {/* 3 COLUMN DATA ALIGNMENT STRUC */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 md:gap-10 items-stretch w-full relative">
            {educationLedger.map((node, idx) => {
              const isHovered = hoveredIdx === idx;

              return (
                <div
                  key={node.id}
                  onMouseEnter={() => {
                    if (window.innerWidth >= 1024) setHoveredIdx(idx);
                  }}
                  onMouseLeave={() => {
                    if (window.innerWidth >= 1024) setHoveredIdx(null);
                  }}
                  className="relative flex flex-col justify-between h-full p-4 transition-all duration-500 select-none cursor-default lg:cursor-none group rounded-lg border border-white/[0.01] bg-white/[0.002] md:bg-transparent"
                >
                  {/* DESIGN COSMETIC: METRIC GLASS NEBULAR BLUR FLUID PANEL */}
                  <div 
                    className={`absolute inset-0 bg-white/[0.01] backdrop-blur-[2px] transition-all duration-500 rounded-lg pointer-events-none -z-10 ${
                      isHovered ? "opacity-100 scale-105 border border-white/5 shadow-[0_20px_40px_rgba(0,0,0,0.4)]" : "opacity-0 md:opacity-0 scale-100 border border-transparent"
                    }`}
                  />

                  {/* TACTICAL COMPASS CORNER BLUEPRINT CROSSHAIRS */}
                  <div className={`absolute top-0 left-0 w-2 h-2 border-t border-l border-white/30 transition-all duration-300 ${isHovered ? "opacity-100 scale-110" : "opacity-0"}`} />
                  <div className={`absolute top-0 right-0 w-2 h-2 border-t border-r border-white/30 transition-all duration-300 ${isHovered ? "opacity-100 scale-110" : "opacity-0"}`} />
                  <div className={`absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/30 transition-all duration-300 ${isHovered ? "opacity-100 scale-110" : "opacity-0"}`} />
                  <div className={`absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/30 transition-all duration-300 ${isHovered ? "opacity-100 scale-110" : "opacity-0"}`} />

                  {/* Text Records Field Block */}
                  <div className="flex flex-col h-full justify-between gap-4">
                    <div className="pb-2 border-b border-white/[0.03]">
                      <div className="space-y-1">
                        <span className={`font-mono text-[6.5px] tracking-widest block font-bold uppercase transition-colors duration-300 ${isHovered ? "text-white/60" : "text-white/30"}`}>
                          {node.spec}
                        </span>
                        <h2 className="text-base font-light text-white tracking-wide group-hover:text-white leading-tight transition-colors duration-300">
                          {node.degree}
                        </h2>
                        <p className="text-[11px] text-[#8A8C95]/70 font-light mt-1">
                          {node.institution}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 font-mono text-[9px]">
                      <div className="text-white/50 tracking-wide group-hover:text-white transition-colors">
                        <span className="text-white/20 font-bold">//</span> {node.metrics}
                      </div>
                      <div className="text-[#8A8C95]/40 uppercase text-[8px]">
                        // {node.location}
                      </div>
                      <div className="text-[#8A8C95]/20 group-hover:text-white/40 font-bold text-[7px] tracking-widest uppercase transition-colors pt-1">
                        [ TARGET_CYCLE: {node.period} ]
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>

      <Navbar navExpanded={navExpanded} setNavExpanded={setNavExpanded} />
    </div>
  );
};

export default Education;