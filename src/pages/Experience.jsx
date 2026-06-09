import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

const Experience = () => {
  const navigate = useNavigate();
  const [navExpanded, setNavExpanded] = useState(false);
  const [streamActive, setStreamActive] = useState(false);

  const luxuryEase = [0.16, 1, 0.3, 1];

  useEffect(() => {
    const timer = setTimeout(() => setStreamActive(true), 300);
    return () => clearTimeout(timer);
  }, []);

  // RECRUITER-FRIENDLY NATURAL ENGLISH STRINGS
  const professionalTimeline = [
    {
      id: 0,
      role: "Frontend Engineering Intern",
      company: "Meteoros Sensing Private Limited",
      location: "Chennai, TN",
      period: "DEC 2025 – PRESENT",
      spec: "SYS // SCADA_TELEM_CORE",
      tech: ["React.js", "Tailwind CSS", "REST APIs", "RBAC Security"],
      desc: "Built and designed interactive web widgets for real-time monitoring software. Turned high-fidelity layouts into clean React components, set up user access permissions, and linked live server metrics to frontend UI dashboards smoothly."
    },
    {
      id: 1,
      role: "Full-Stack Web Intern",
      company: "OctaNet Services Pvt Ltd",
      location: "Remote Node",
      period: "TASK_CYCLE_02",
      spec: "DOM // RUNTIME_UTILITIES",
      tech: ["JavaScript (ES6+)", "DOM Logic", "Local Storage"],
      desc: "Programmed dynamic web tools using raw JavaScript and browser events. Built secure browser storage handlers to save application configurations and prevent data loss when a user refreshes the page."
    }
  ];

  return (
    <div className="w-screen h-screen min-h-screen lg:max-h-screen overflow-x-hidden overflow-y-auto lg:overflow-hidden bg-[#05060b] text-[#F4F4F6] relative font-sans selection:bg-[#D4AF37]/20 selection:text-[#D4AF37]">
      
      {/* ========================================================= */}
      {/* TWIN COORDINATE TRACKERS (THE OPTIMIZED ROCKET SYSTEM)   */}
      {/* ========================================================= */}
      
      {/* 1. HORIZONTAL TRACKER (Moving forward continuously across the top) */}
      <div className="absolute top-20 sm:top-24 left-[10%] right-[10%] h-[1px] bg-white/[0.03] z-0">
        <motion.div
          animate={{ left: ["0%", "100%"] }}
          transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
          className="absolute top-1/2 -translate-y-1/2 flex items-center"
          style={{ x: "-100%" }}
        >
          <div className="w-1 h-1 bg-[#D4AF37] rounded-full shadow-[0_0_8px_#D4AF37]" />
          <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#D4AF37]/40 origin-right" />
          <span className="font-mono text-[5px] text-[#D4AF37]/30 tracking-widest ml-2 uppercase select-none">ALT_VECTOR_X</span>
        </motion.div>
      </div>

      {/* 2. VERTICAL TRACKER (Moving backward/downward continuously on the left margin) */}
      <div className="absolute top-0 bottom-0 left-4 sm:left-8 md:left-16 w-[1px] bg-white/[0.03] z-0 hidden sm:block">
        <motion.div
          animate={{ top: ["0%", "100%"] }}
          transition={{ repeat: Infinity, duration: 16, ease: "linear" }}
          className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center"
          style={{ y: "-100%" }}
        >
          <span className="font-mono text-[5px] text-white/10 tracking-widest -rotate-90 origin-bottom mb-4 uppercase select-none">DEPTH_Y</span>
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent to-[#D4AF37]/30" />
          <div className="w-1 h-1 bg-white rounded-full shadow-[0_0_6px_#fff]" />
        </motion.div>
      </div>

      {/* HEADER HUD SYSTEMS */}
      <header className="w-full absolute lg:fixed top-0 inset-x-0 p-4 sm:p-6 md:p-10 flex justify-between items-center z-50 bg-gradient-to-b from-[#05060b] via-[#05060b]/90 to-transparent">
        <button 
          onClick={() => navigate("/")} 
          className="font-mono text-[9px] tracking-[0.4em] text-[#8A8C95] hover:text-[#D4AF37] uppercase transition-colors relative z-50"
        >
          ← ESCAPE // CORE_MATRIX
        </button>
        <span className="font-mono text-[9px] tracking-[0.3em] text-[#D4AF37]/40 uppercase font-bold hidden sm:block">
          SYS_METRICS // <span className="text-[#D4AF37]">VECTOR_SYNC_TRUE</span>
        </span>
      </header>

      {/* MASTER CONTAINER CANVAS */}
      <div className="w-full h-full min-h-[calc(100vh-4rem)] lg:min-h-0 flex flex-col justify-center items-center px-4 sm:px-6 md:px-12 pt-28 sm:pt-36 lg:pt-0 pb-16 lg:pb-0 relative z-10">
        <div className="w-full max-w-4xl pl-0 sm:pl-8 md:pl-16">
          
          {/* TITLE FRAME HEADLINE */}
          <div className="mb-10 sm:mb-16 lg:mb-20 border-b border-white/[0.04] pb-4 sm:pb-6 lg:pb-8 relative">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-1 h-1 bg-[#D4AF37] rounded-sm shadow-[0_0_6px_#D4AF37]" />
              <p className="font-mono text-[8px] tracking-[0.5em] text-[#D4AF37] uppercase font-bold">// CAREER STRATA LOG</p>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extralight tracking-tight text-white leading-none">
              Professional <span className="font-serif italic text-[#D4AF37]">Stations</span>
            </h1>
          </div>

          {/* BORDERLESS RESPONSIVE GRID TEXT OVERLAYS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 lg:gap-16 items-start">
            {professionalTimeline.map((station, idx) => (
              <motion.div
                key={station.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: streamActive ? 1 : 0, y: streamActive ? 0 : 15 }}
                transition={{ duration: 1, delay: idx * 0.25, ease: luxuryEase }}
                whileHover={{ x: window.innerWidth >= 1024 ? 3 : 0 }}
                className="relative flex flex-col justify-between h-full transition-all duration-300 select-none group"
              >
                <div>
                  {/* Station Spec Metric Meta */}
                  <div className="pb-3 mb-4 flex justify-between items-start gap-4 border-b border-white/[0.03]">
                    <div className="space-y-0.5 min-w-0">
                      <span className="font-mono text-[7px] tracking-widest text-[#D4AF37] block font-bold uppercase">
                        {station.spec}
                      </span>
                      <h2 className="text-lg sm:text-xl font-light text-white tracking-wide group-hover:text-[#D4AF37] transition-colors duration-300 truncate">
                        {station.role}
                      </h2>
                      <p className="text-xs text-[#8A8C95]/80 font-light truncate">
                        {station.company} — <span className="text-white/20 font-mono text-[9px]">{station.location}</span>
                      </p>
                    </div>
                  </div>

                  {/* Clean, Floating Narrative Text */}
                  <p className="text-xs md:text-sm text-[#8A8C95] font-light leading-relaxed mb-6 opacity-90 md:opacity-80 md:group-hover:opacity-100 md:group-hover:text-[#F4F4F6] transition-all duration-300 break-words">
                    {station.desc}
                  </p>
                </div>

                {/* Tech Chips Footer Stack */}
                <div className="space-y-3 pt-2">
                  <div className="flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-[8px] tracking-wider text-white/40 md:text-white/30 md:group-hover:text-white/50 transition-colors duration-300">
                    {station.tech.map((t, i) => (
                      <span key={i} className="flex items-center gap-1">
                        <span className="text-[#D4AF37]/30 font-bold">//</span> {t}
                      </span>
                    ))}
                  </div>
                  
                  {/* Absolute Base System Time Tracker */}
                  <div className="font-mono text-[7px] tracking-widest text-[#8A8C95]/30 md:text-[#8A8C95]/20 md:group-hover:text-[#D4AF37]/30 transition-colors duration-300 uppercase font-bold">
                    [ RECORDED_CYCLE: {station.period} ]
                  </div>
                </div>

              </motion.div>
            ))}
          </div>

        </div>
      </div>

      <Navbar navExpanded={navExpanded} setNavExpanded={setNavExpanded} />
    </div>
  );
};

export default Experience;