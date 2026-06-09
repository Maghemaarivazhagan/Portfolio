import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

// =========================================================
// PREMIUM BACKGROUND: ANIMATED HIGH-DEFINITION MILKY WAY
// =========================================================
const MilkyWayBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-[#05060b]">
      {/* 1. DEEP SPACE BACKDROP & STRUCTURAL GRID */}
      <div className="absolute inset-0 bg-[#05060b]" />
      <div className="absolute inset-0 opacity-[0.015] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:40px_40px]" />
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
      
      {/* 2. HYPER-RADIANT GALACTIC SINGULARITY CORE */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-gradient-to-r from-white/[0.03] to-transparent blur-[120px] rounded-full z-10 animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-white/[0.02] blur-[70px] rounded-full z-10" />

      {/* 3. MULTI-LAYERED SWIRLING GALAXY SPIRAL ARMS */}
      {/* Arm Layer 1: Clockwise Outer Whisps */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 160, ease: "linear" }}
        style={{ position: "absolute", top: "50%", left: "50%", x: "-50%", y: "-50%", transformOrigin: "center center" }}
        className="w-[170vw] h-[170vw] opacity-30 select-none"
      >
        <svg className="w-full h-full text-white/[0.04]" viewBox="0 0 1000 1000" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M500 500 C650 350, 800 400, 850 600 C900 800, 700 950, 500 900 C250 830, 100 600, 150 380 C200 160, 420 50, 500 500 Z" stroke="currentColor" strokeWidth="2" strokeDasharray="8 16" />
          <path d="M500 500 C580 420, 700 450, 740 560 C780 670, 660 780, 540 760 C420 740, 340 600, 380 480 C420 360, 520 320, 500 500 Z" stroke="currentColor" strokeWidth="1" strokeDasharray="3 9" />
        </svg>
      </motion.div>

      {/* Arm Layer 2: Counter-Clockwise Inner Dust Interlock */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 220, ease: "linear" }}
        style={{ position: "absolute", top: "50%", left: "50%", x: "-50%", y: "-50%", transformOrigin: "center center" }}
        className="w-[150vw] h-[150vw] opacity-20 select-none"
      >
        <svg className="w-full h-full text-white/[0.03]" viewBox="0 0 1000 1000" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M500 500 C350 650, 200 600, 150 400 C100 200, 300 50, 500 100 C750 170, 900 400, 850 620 C800 840, 580 950, 500 500 Z" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 12" />
        </svg>
      </motion.div>

      {/* 4. HIGH-VELOCITY PARTICULATE ORBITAL STREAM */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 90, ease: "linear" }}
        style={{ position: "absolute", top: "50%", left: "50%", x: "-50%", y: "-50%", transformOrigin: "center center" }}
        className="w-[130vw] h-[130vw] opacity-70"
      >
        {/* Luminous Core Star Clusters */}
        <div className="absolute top-[35%] left-[45%] w-1.5 h-1.5 bg-white/40 rounded-full shadow-[0_0_8px_#fff]" />
        <div className="absolute bottom-[30%] right-[38%] w-1 h-1 bg-white/50 rounded-full shadow-[0_0_6px_#fff]" />
        <div className="absolute top-[58%] right-[28%] w-[2px] h-[2px] bg-white/60 rounded-full shadow-[0_0_4px_#fff]" />
        <div className="absolute bottom-[48%] left-[25%] w-1.5 h-1.5 bg-white/30 rounded-full shadow-[0_0_8px_#fff]" />
        
        {/* Microscopic Nebula Shards */}
        <div className="absolute top-[20%] right-[40%] w-[1px] h-[1px] bg-white/30 rounded-full" />
        <div className="absolute bottom-[15%] left-[42%] w-[1px] h-[1px] bg-white/20 rounded-full" />
      </motion.div>

      {/* 5. TACTICAL BLUEPRINT ANCHORS */}
      <div className="absolute top-6 left-6 md:top-12 md:left-12 w-3 h-3 border-t border-l border-white/10" />
      <div className="absolute top-6 right-6 md:top-12 md:right-12 w-3 h-3 border-t border-r border-white/10" />
      <div className="absolute bottom-6 left-6 md:bottom-12 md:left-12 w-3 h-3 border-b border-l border-white/10" />
      <div className="absolute bottom-6 right-6 md:bottom-12 md:right-12 w-3 h-3 border-b border-r border-white/10" />
    </div>
  );
};

const Contact = () => {
  const navigate = useNavigate();
  const [navExpanded, setNavExpanded] = useState(false);
  const [activeProfile, setActiveProfile] = useState("github");

  // RECRUITER-FRIENDLY NATURAL ENGLISH STRINGS
  const terminalGateways = [
    { 
      id: "github", 
      name: "GitHub Repository", 
      classification: "REPOS // DEV_LEDGER", 
      link: "https://github.com/Maghemaarivazhagan", 
      category: "CODEBASE", 
      hash: "0x8F92", 
      metric: "REPOS // ACTIVE_TREES",
      dataLog: "My open-source code depository. Here you can explore my projects, frontend code components, responsive layout systems, and programming files." 
    },
    { 
      id: "linkedin", 
      name: "LinkedIn Identity", 
      classification: "NET // PRO_NODE", 
      link: "https://www.linkedin.com/in/maghema222/", 
      category: "NETWORK", 
      hash: "0x3C41", 
      metric: "CONN // STABLE_PEERS",
      dataLog: "My professional network profile. This platform contains my career journey history, latest engineering internship updates, and professional skills." 
    },
    { 
      id: "leetcode", 
      name: "LeetCode Engine", 
      classification: "RUN // RUNTIME_CORE", 
      link: "https://leetcode.com/u/Maghema/", 
      category: "ALGORITHM", 
      hash: "0x7A12", 
      metric: "SOLVED // 100+ PROBLEMS",
      dataLog: "My algorithmic coding profile. This board tracks my problem-solving practice where I write optimized solutions to master data structures and algorithms." 
    },
    { 
      id: "gfg", 
      name: "GeeksforGeeks", 
      classification: "COMP // LOGIC_STRATA", 
      link: "https://www.geeksforgeeks.org/profile/maghemaariv9uxn", 
      category: "ALGORITHM", 
      hash: "0x5E88", 
      metric: "RANK // 3RD IN COLLEGE",
      dataLog: "My computer science learning dashboard. Tracks my solved data structure questions, coding interview preparation points, and institute leaderboard ranking." 
    }
  ];

  const currentSelectionData = terminalGateways.find(item => item.id === activeProfile);

  return (
    <div className="w-screen h-screen min-h-screen lg:max-h-screen overflow-x-hidden overflow-y-auto lg:overflow-hidden bg-[#05060b] text-[#F4F4F6] relative font-sans p-4 sm:p-6 md:p-12 lg:px-24 lg:py-20 selection:bg-white/10 selection:text-white">
      <MilkyWayBackground />

      {/* STRATIFIED SYSTEM BOUNDARY MARGIN LINES */}
      <div className="absolute left-12 top-24 bottom-24 w-[1px] bg-white/[0.02] hidden lg:block" />
      <div className="absolute right-12 top-24 bottom-24 w-[1px] bg-white/[0.02] hidden lg:block" />

      {/* HEADER HUD CONFIGURATIONS */}
      <header className="w-full absolute lg:fixed top-0 inset-x-0 p-4 sm:p-6 md:p-10 flex justify-between items-center z-50">
        <button 
          onClick={() => navigate("/")} 
          className="font-mono text-[9px] tracking-[0.4em] text-[#8A8C95] hover:text-white uppercase transition-colors relative z-50"
        >
          ← ESCAPE // CORE_MAIN_ROUTER
        </button>
        <span className="font-mono text-[9px] tracking-[0.3em] text-white/20 uppercase font-bold hidden sm:block">
          MAINFRAME // <span className="text-white/40">EXTERNAL_PORTALS</span>
        </span>
      </header>

      {/* MAIN CONTENT FIELD ARCHITECTURE */}
      <div className="w-full h-full min-h-[calc(100vh-6rem)] lg:min-h-0 flex flex-col justify-center items-center relative z-10 max-w-5xl mx-auto pt-16 sm:pt-20 md:pt-24 lg:pt-0 pb-12 lg:pb-0 pl-0 sm:pl-4 md:pl-8 lg:pl-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 w-full items-center">
          
          {/* LEFT COLUMN PANEL: LINKS CONTROLLER */}
          <div className="lg:col-span-5 flex flex-col gap-4 w-full">
            
            {/* Sector Headline */}
            <div className="mb-2 lg:mb-4">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-1.5 h-1.5 bg-white/30 rounded-none rotate-45" />
                <span className="font-mono text-[7px] tracking-[0.4em] text-white/30 uppercase font-bold">PORTAL_SELECTOR</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extralight tracking-tight text-white uppercase">
                Gateways
              </h1>
            </div>

            {/* Select Button Blocks */}
            <div className="flex flex-col gap-2 w-full">
              {terminalGateways.map((gate) => {
                const isActive = activeProfile === gate.id;
                return (
                  <button
                    key={gate.id}
                    onClick={() => setActiveProfile(gate.id)}
                    onMouseEnter={() => {
                      if (window.innerWidth >= 1024) setActiveProfile(gate.id);
                    }}
                    className={`w-full text-left relative px-3 sm:px-4 py-2.5 sm:py-3 border transition-all duration-300 rounded-none cursor-default lg:cursor-none flex items-center justify-between gap-4 ${
                      isActive 
                        ? "bg-white/[0.02] border-white/20 pl-5 sm:pl-6 shadow-[0_10px_20px_rgba(0,0,0,0.2)]" 
                        : "bg-transparent border-white/[0.03] hover:border-white/10"
                    }`}
                  >
                    {isActive && <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-white/60" />}
                    
                    <div className="flex flex-col min-w-0">
                      <span className="font-mono text-[5.5px] sm:text-[6px] tracking-[0.15em] sm:tracking-[0.2em] text-white/20 uppercase truncate">
                        {gate.classification}
                      </span>
                      <span className={`text-xs sm:text-sm tracking-wide truncate transition-colors ${isActive ? "text-white font-normal" : "text-[#8A8C95]"}`}>
                        {gate.name}
                      </span>
                    </div>

                    <div className="font-mono text-[8px] text-white/10 group-hover:text-white/30 transition-colors flex-shrink-0">
                      {gate.hash}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN PANEL: TELEMETRY READOUT INTERFACE */}
          <div className="lg:col-span-7 flex flex-col w-full justify-center min-h-[280px] sm:min-h-[300px]">
            <div className="bg-[#08090d]/90 border border-white/[0.05] p-4 sm:p-6 rounded-none relative flex flex-col h-full justify-between shadow-[0_30px_60px_rgba(0,0,0,0.5)] backdrop-blur-md">
              
              {/* Technical Console Ticks */}
              <div className="absolute top-3 right-4 font-mono text-[6px] text-white/10 hidden sm:block">CON_LOG_v1.0.4</div>
              <div className="absolute top-3 left-4 flex gap-1">
                <div className="w-1 h-1 rounded-full bg-white/20" />
                <div className="w-1 h-1 rounded-full bg-white/20" />
                <div className="w-1 h-1 rounded-full bg-white/20" />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSelectionData.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col h-full justify-between pt-3 sm:pt-4"
                >
                  <div className="space-y-3 sm:space-y-4">
                    <div className="space-y-0.5 sm:space-y-1">
                      <div className="font-mono text-[6px] sm:text-[6.5px] tracking-[0.2em] sm:tracking-[0.3em] text-white/40 uppercase">
                        // INITIALIZED_NODE: {currentSelectionData.hash}
                      </div>
                      <h3 className="text-lg sm:text-xl font-light text-white tracking-wide uppercase">
                        {currentSelectionData.name}
                      </h3>
                    </div>

                    {/* Integrated Mainframe Text Logging Block */}
                    <div className="bg-black/30 border border-white/[0.02] p-3 sm:p-4 font-mono text-[10px] sm:text-[11px] text-[#8A8C95] leading-relaxed rounded-none opacity-90 break-words">
                      <span className="text-white/40 block mb-1">$&gt; cat descriptor_log.txt</span>
                      {currentSelectionData.dataLog}
                    </div>
                  </div>

                  {/* Terminal Console Footer Data Metrics */}
                  <div className="pt-4 sm:pt-6 border-t border-white/[0.04] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 font-mono text-[7.5px] sm:text-[8px]">
                    <div className="text-white/40">
                      <span className="text-white/20 font-bold">PARAM //</span> {currentSelectionData.metric}
                    </div>
                    
                    <a
                      href={currentSelectionData.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 border border-white/10 hover:bg-white hover:text-black font-bold tracking-widest text-[6.5px] sm:text-[7px] transition-all duration-300 uppercase block text-center select-all lg:select-none cursor-pointer lg:cursor-none"
                    >
                      Establish Connection // EXEC_01 →
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>

      <Navbar navExpanded={navExpanded} setNavExpanded={setNavExpanded} />
    </div>
  );
};

export default Contact;