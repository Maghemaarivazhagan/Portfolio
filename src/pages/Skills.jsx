import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

// =========================================================
// COSMETIC COMPONENT 1: THE TARGET-LOCK HUD WRAPPER
// =========================================================
const CosmeticFrame = ({ children }) => {
  const [isHovered, setIsHovered] = useState(false);
  const luxuryEase = [0.16, 1, 0.3, 1];

  return (
    <div 
      className="relative cursor-default lg:cursor-pointer"
      onMouseEnter={() => { if (window.innerWidth >= 1024) setIsHovered(true); }}
      onMouseLeave={() => { if (window.innerWidth >= 1024) setIsHovered(false); }}
    >
      <AnimatePresence>
        {isHovered && (
          <>
            {/* Top Left Bracket */}
            <motion.div
              initial={{ x: 8, y: 8, opacity: 0 }}
              animate={{ x: -2, y: -2, opacity: 1 }}
              exit={{ x: 8, y: 8, opacity: 0 }}
              transition={{ duration: 0.3, ease: luxuryEase }}
              className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-[#D4AF37] z-20 pointer-events-none"
            />
            {/* Top Right Bracket */}
            <motion.div
              initial={{ x: -8, y: 8, opacity: 0 }}
              animate={{ x: 2, y: -2, opacity: 1 }}
              exit={{ x: -8, y: 8, opacity: 0 }}
              transition={{ duration: 0.3, ease: luxuryEase }}
              className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-[#D4AF37] z-20 pointer-events-none"
            />
            {/* Bottom Left Bracket */}
            <motion.div
              initial={{ x: 8, y: -8, opacity: 0 }}
              animate={{ x: -2, y: 2, opacity: 1 }}
              exit={{ x: 8, y: -8, opacity: 0 }}
              transition={{ duration: 0.3, ease: luxuryEase }}
              className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-[#D4AF37] z-20 pointer-events-none"
            />
            {/* Bottom Right Bracket */}
            <motion.div
              initial={{ x: -8, y: -8, opacity: 0 }}
              animate={{ x: 2, y: 2, opacity: 1 }}
              exit={{ x: -8, y: -8, opacity: 0 }}
              transition={{ duration: 0.3, ease: luxuryEase }}
              className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-[#D4AF37] z-20 pointer-events-none"
            />
          </>
        )}
      </AnimatePresence>
      {children}
    </div>
  );
};

// =========================================================
// COSMETIC COMPONENT 2: CORNER DATA PIPELINE BOOTSTRAPPER
// =========================================================
const CornerTelemetry = () => {
  const [ticks, setTicks] = useState("// STREAM // CONNECTED // AZ-90");

  useEffect(() => {
    const logs = [
      "// STREAM // CONNECTED // AZ-90",
      "// NET_PING // 12ms // STABLE",
      "// CORE_PARADIGMS // COMPILED",
      "// RECONCILER // SYNC_TRUE"
    ];
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % logs.length;
      setTicks(logs[index]);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-8 left-8 z-30 font-mono text-[8px] tracking-[0.2em] text-[#8A8C95]/30 pointer-events-none uppercase hidden xl:block select-none">
      <motion.p 
        key={ticks} 
        initial={{ opacity: 0, y: 4 }} 
        animate={{ opacity: 1, y: 0 }} 
        exit={{ opacity: 0, y: -4 }} 
        transition={{ duration: 0.4 }}
      >
        {ticks}
      </motion.p>
    </div>
  );
};

// =========================================================
// HIGH-VISIBILITY CELESTIAL DUST LAYERS
// =========================================================
const CelestialDust = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 90, ease: "linear" }}
        className="absolute inset-[-50%] flex items-center justify-center"
      >
        <div className="absolute top-[15%] left-[25%] w-[2px] h-[2px] bg-white rounded-full opacity-70 shadow-[0_0_8px_#fff]" />
        <div className="absolute top-[75%] left-[15%] w-[2.5px] h-[2.5px] bg-white rounded-full opacity-60 shadow-[0_0_6px_#fff]" />
        <div className="absolute top-[85%] right-[30%] w-[1.5px] h-[1.5px] bg-white rounded-full opacity-50" />
        <div className="absolute top-[35%] right-[20%] w-[3px] h-[3px] bg-[#D4AF37] rounded-full opacity-80 shadow-[0_0_10px_#D4AF37]" />
        <div className="absolute bottom-[20%] left-[45%] w-[2.5px] h-[2.5px] bg-[#D4AF37] rounded-full opacity-70 shadow-[0_0_8px_#D4AF37]" />
      </motion.div>

      <motion.div
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 65, ease: "linear" }}
        className="absolute inset-[-30%] flex items-center justify-center"
      >
        <div className="absolute top-[40%] left-[10%] w-[2px] h-[2px] bg-white rounded-full opacity-80 shadow-[0_0_6px_#fff]" />
        <div className="absolute bottom-[15%] right-[25%] w-[2.5px] h-[2.5px] bg-white rounded-full opacity-70 shadow-[0_0_8px_#fff]" />
        <div className="absolute top-[25%] right-[15%] w-[3px] h-[3px] bg-[#D4AF37] rounded-full opacity-60 shadow-[0_0_10px_#D4AF37]" />
      </motion.div>
    </div>
  );
};

const Skills = () => {
  const navigate = useNavigate();
  const [navExpanded, setNavExpanded] = useState(false);
  
  const origamiEase = [0.25, 1, 0.3, 1];

  const designSpectrum = [
    { name: "Figma", focus: "ui/ux layout", spec: "SYS // UI-UX_ASSEMBLY", desc: "Designing high-fidelity components, reusable UI libraries, responsive wireframes, and interactive click-through prototypes." },
    { name: "SVG Vector", focus: "scalable graphics", spec: "SYS // MATH_GRAPHICS", desc: "Creating light, clean vector graphics that fit smoothly into code without losing image quality on high-resolution screens." },
    { name: "Interface Architecture", focus: "visual design", spec: "SYS // VISUAL_ARCH", desc: "Structuring screens with professional fonts, clear visual paths, and balanced layout margins to make tools easy to use." }
  ];

  const engineeringSpectrum = [
    { name: "React.js", focus: "web applications", spec: "ENG // V-DOM_CORE", desc: "Building modular web apps using reusable components, clean custom hooks, and fast state management structures." },
    { name: "Redux Toolkit", focus: "state management", spec: "ENG // STATE_SYNC", desc: "Setting up central, predictable data stores to handle information flows smoothly across large web applications." },
    { name: "JavaScript / Java", focus: "programming", spec: "ENG // COMPILER_PARADIGMS", desc: "Writing efficient front-end interface scripts coupled with a solid foundation in back-end Object-Oriented programming logic." },
    { name: "Tailwind CSS", focus: "styling workflows", spec: "ENG // ATOMIC_STYLE", desc: "Developing modern web layouts quickly with atomic styles that scale perfectly across mobile, tablet, and desktop screens." },
    { name: "MySQL / MongoDB", focus: "database layout", spec: "ENG // RELATIONAL_DB", desc: "Designing relational database tables, managing NoSQL document collections, and writing clean, optimized data queries." }
  ];

  return (
    <div className="skills-viewport-deck w-screen min-h-screen bg-[#05060b] text-[#F4F4F6] relative font-sans overflow-x-hidden p-4 sm:p-6 md:p-12 lg:px-20 lg:py-16 pb-32 sm:pb-44 selection:bg-[#D4AF37]/20 selection:text-[#D4AF37]">
      
      {/* 1. CELESTIAL BACKGROUND DRIFT PARTICLES */}
      <CelestialDust />

      {/* 2. RADIANT BACKGROUND GLOWS */}
      <div className="absolute top-0 left-0 w-[300px] h-[300px] sm:w-[600px] sm:h-[600px] bg-[#D4AF37] opacity-[0.015] blur-[100px] sm:blur-[180px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-[10%] right-[-10%] w-[250px] h-[250px] sm:w-[500px] sm:h-[500px] bg-[#8A8C95] opacity-[0.01] blur-[100px] sm:blur-[180px] rounded-full pointer-events-none z-0" />
      
      {/* 3. THE FINE DOT-MATRIX COSMIC GRID MESH */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.025] bg-[radial-gradient(#F4F4F6_1px,transparent_1px)] [background-size:40px_40px] z-0" />

      {/* 4. HIGH-VISIBILITY SWEEPING RADAR TRACKERS (CRITICAL FIX: overflow-hidden stops horizontal scroll leak) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 flex items-center justify-center opacity-[0.08] sm:opacity-[0.12]">
        {/* Giant Outer Rotating Ring */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
          className="absolute w-[450px] h-[450px] sm:w-[850px] sm:h-[850px] xl:w-[1100px] xl:h-[1100px] rounded-full border border-dashed border-white/40"
        />
        {/* Mid-Tier Counter-Rotating Ring with Tracking Node */}
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
          className="absolute w-[320px] h-[320px] sm:w-[550px] sm:h-[550px] xl:w-[750px] xl:h-[750px] rounded-full border border-white/60 flex items-center justify-center"
        >
          <div className="absolute top-0 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-[#D4AF37] rounded-full shadow-[0_0_18px_#D4AF37,0_0_30px_#D4AF37]" />
          <div className="absolute bottom-4 font-mono text-[6px] sm:text-[8px] font-bold tracking-widest text-white/80 -rotate-90 uppercase hidden sm:block">TRK // ORBIT_SCAN</div>
        </motion.div>
        {/* Inner Concentric Core Ring */}
        <div className="absolute w-[200px] h-[200px] sm:w-[350px] h-[350px] rounded-full border border-white/20" />
      </div>

      {/* FIXED RETINA FINE STAR BACKGROUND PINPOINTS */}
      <div className="absolute inset-0 pointer-events-none opacity-60 z-0">
        <div className="absolute top-[20%] left-[70%] w-[2.5px] h-[2.5px] bg-[#D4AF37] rounded-full shadow-[0_0_8px_#D4AF37]" />
        <div className="absolute top-[65%] left-[85%] w-[2px] h-[2px] bg-white rounded-full shadow-[0_0_6px_#fff]" />
        <div className="absolute bottom-[20%] left-[15%] w-[2.5px] h-[2.5px] bg-white rounded-full shadow-[0_0_8px_#fff]" />
      </div>

      {/* Cybernetic Structural Corner Accents */}
      <div className="absolute top-10 left-10 text-[8px] font-mono text-white/10 pointer-events-none hidden lg:block">SYS_REBUILD // VER_4.0.26</div>
      <div className="absolute top-10 right-10 text-[8px] font-mono text-white/10 pointer-events-none hidden lg:block">LAT_CTRL // 13.0827° N</div>
      <div className="absolute top-1/2 left-6 -translate-y-1/2 text-white/[0.04] font-mono text-[9px] tracking-[0.5em] rotate-90 origin-left pointer-events-none hidden xl:block">CRITICAL_INTERFACE_SYSTEM</div>

      {/* TOP DECK HEADER TELEMETRY */}
      <header className="w-full absolute lg:fixed top-0 inset-x-0 p-4 sm:p-6 md:p-10 flex justify-between items-center z-40 bg-gradient-to-b from-[#05060b] via-[#05060b]/90 to-transparent">
        <button 
          onClick={() => navigate("/")} 
          className="font-mono text-[9px] tracking-[0.4em] text-[#8A8C95] hover:text-[#D4AF37] uppercase transition-colors flex items-center gap-2 group relative z-50 cursor-pointer lg:cursor-none"
        >
          <span className="inline-block transform group-hover:-translate-x-1 transition-transform">←</span> ESCAPE // CORE_MATRIX
        </button>
        <span className="font-mono text-[9px] tracking-[0.3em] text-[#D4AF37]/40 uppercase font-bold hidden sm:block">
          SPECTRUM_ANALYSIS // <span className="text-[#D4AF37] animate-pulse">ACTIVE_SCAN</span>
        </span>
      </header>

      {/* MAIN CONTAINER */}
      <motion.div 
        initial={{ opacity: 0, scaleY: 0.1, scaleX: 0.8, rotateX: 25, filter: "blur(20px)" }}
        animate={{ opacity: 1, scaleY: 1, scaleX: 1, rotateX: 0, filter: "blur(0px)" }}
        transition={{ duration: 1.4, ease: origamiEase }}
        className="max-w-6xl mx-auto pt-16 sm:pt-20 lg:pt-24 relative z-10 w-full pl-0 sm:pl-4 lg:pl-12"
      >
        {/* PAGE TITLE */}
        <div className="mb-10 sm:mb-16 relative z-10 border-b border-white/[0.06] pb-6 sm:pb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-sm shadow-[0_0_8px_#D4AF37]" />
            <p className="font-mono text-[8px] sm:text-[9px] tracking-[0.5em] sm:tracking-[0.6em] text-[#D4AF37] uppercase font-bold">// CAPABILITIES LEDGER</p>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extralight tracking-tight text-white leading-none">
            Things I <span className="font-serif italic text-[#D4AF37]">Know</span>
          </h1>
        </div>

        {/* TWO-COLUMN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start relative z-10 w-full">
          
          {/* LEFT COLUMN: DESIGN */}
          <div className="space-y-6 sm:space-y-8 w-full">
            <div className="flex justify-between items-center border-l-2 border-[#D4AF37] pl-4 py-0.5">
              <h2 className="font-mono text-[10px] sm:text-xs tracking-[0.25em] sm:tracking-[0.3em] text-[#D4AF37] uppercase font-bold">01 // Creative Architecture</h2>
              <span className="font-mono text-[8px] text-[#8A8C95]/40 font-bold">STAGE_01</span>
            </div>

            <div className="space-y-4 w-full">
              {designSpectrum.map((skill, idx) => (
                <CosmeticFrame key={idx}>
                  <motion.div
                    whileHover={{ y: window.innerWidth >= 1024 ? -3 : 0, borderColor: window.innerWidth >= 1024 ? "rgba(212,175,55,0.5)" : "rgba(212,175,55,0.08)", boxShadow: window.innerWidth >= 1024 ? "0 10px 30px rgba(0,0,0,0.5)" : "none" }}
                    className="bg-[#0e1017]/70 backdrop-blur-xl border border-white/[0.08] p-5 sm:p-6 rounded-xl relative overflow-hidden transition-all duration-500 group w-full"
                  >
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 relative z-10">
                      <div className="space-y-1">
                        <span className="font-mono text-[7px] tracking-widest text-[#8A8C95] font-bold uppercase block">{skill.spec}</span>
                        <h3 className="text-lg sm:text-xl font-light text-[#F4F4F6] group-hover:text-white transition-colors tracking-wide">{skill.name}</h3>
                      </div>
                      <span className="font-mono text-[8px] sm:text-[9px] text-[#8A8C95]/60 group-hover:text-[#D4AF37] border border-white/10 group-hover:border-[#D4AF37]/30 px-2 py-0.5 rounded transition-colors uppercase self-start">
                        // {skill.focus}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#8A8C95] font-light mt-4 leading-relaxed max-w-md relative z-10 opacity-90 break-words">
                      {skill.desc}
                    </p>
                    <div className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-gradient-to-r from-[#D4AF37] via-white to-transparent lg:group-hover:w-full transition-all duration-700 ease-out" />
                  </motion.div>
                </CosmeticFrame>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: CODE */}
          <div className="space-y-6 sm:space-y-8 w-full">
            <div className="flex justify-between items-center border-l-2 border-white/50 pl-4 py-0.5">
              <h2 className="font-mono text-[10px] sm:text-xs tracking-[0.25em] sm:tracking-[0.3em] text-white/80 uppercase font-bold">02 // Engineered Architectures</h2>
              <span className="font-mono text-[8px] text-[#8A8C95]/40 font-bold">STAGE_02</span>
            </div>

            <div className="space-y-4 w-full">
              {engineeringSpectrum.map((skill, idx) => (
                <CosmeticFrame key={idx}>
                  <motion.div
                    whileHover={{ y: window.innerWidth >= 1024 ? -3 : 0, borderColor: window.innerWidth >= 1024 ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.08)", boxShadow: window.innerWidth >= 1024 ? "0 10px 30px rgba(0,0,0,0.5)" : "none" }}
                    className="bg-[#0e1017]/70 backdrop-blur-xl border border-white/[0.08] p-5 sm:p-6 rounded-xl relative overflow-hidden transition-all duration-500 group w-full"
                  >
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 relative z-10">
                      <div className="space-y-1">
                        <span className="font-mono text-[7px] tracking-widest text-[#8A8C95] font-bold uppercase block">{skill.spec}</span>
                        <h3 className="text-lg sm:text-xl font-light text-[#F4F4F6] group-hover:text-white transition-colors tracking-wide">{skill.name}</h3>
                      </div>
                      <span className="font-mono text-[8px] sm:text-[9px] text-[#8A8C95]/60 group-hover:text-white border border-white/10 group-hover:border-white/30 px-2 py-0.5 rounded transition-colors uppercase self-start">
                        // {skill.focus}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#8A8C95] font-light mt-4 leading-relaxed max-w-md relative z-10 opacity-90 break-words">
                      {skill.desc}
                    </p>
                    <div className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-gradient-to-r from-white/40 via-white/10 to-transparent lg:group-hover:w-full transition-all duration-700 ease-out" />
                  </motion.div>
                </CosmeticFrame>
              ))}
            </div>
          </div>

        </div>
      </motion.div>

      {/* COSMIC CORNER PIPELINE ENGINE LOGS */}
      <CornerTelemetry />

      <Navbar navExpanded={navExpanded} setNavExpanded={setNavExpanded} />

      {/* LOCAL STYLES BLOCK: INJECTS PREMIUM SCROLL MECHANICAL OVERRIDES */}
      <style>{`
        /* Kill standard white desktop scrollbar with a sleek custom template */
        ::-webkit-scrollbar {
          width: 6px;
        }
        ::-webkit-scrollbar-track {
          background: #05060b;
        }
        ::-webkit-scrollbar-thumb {
          background: rgba(212, 175, 55, 0.15);
          border-radius: 99px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: rgba(212, 175, 55, 0.3);
        }
      `}</style>
    </div>
  );
};

export default Skills;