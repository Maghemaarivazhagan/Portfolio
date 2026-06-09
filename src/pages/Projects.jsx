import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";


const CelestialDust = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 140, ease: "linear" }}
        className="absolute inset-[-50%] flex items-center justify-center opacity-40"
      >
        <div className="absolute top-[25%] left-[20%] w-[2px] h-[2px] bg-white rounded-full shadow-[0_0_6px_#fff]" />
        <div className="absolute bottom-[30%] right-[20%] w-[2.5px] h-[2.5px] bg-[#D4AF37] rounded-full shadow-[0_0_8px_#D4AF37]" />
      </motion.div>
    </div>
  );
};

const Projects = () => {
  const navigate = useNavigate();
  const [navExpanded, setNavExpanded] = useState(false);
  const [isExploded, setIsExploded] = useState(false);

  useEffect(() => {
    const detonator = setTimeout(() => {
      setIsExploded(true);
    }, 700);

    return () => clearTimeout(detonator);
  }, []);

 
  const projectMatrix = [
    {
      id: 1,
      title: "AI College Chatbot",
      focus: "full-stack integration",
      spec: "SYS // FLASK_MYSQL_CORE",
      tech: ["React", "Flask", "MySQL"],
      desc: "Built the front-end user interface for an AI chatbot that answers student questions. Connected the platform to a Flask API and a MySQL database to save and display chat histories safely.",
      github: "https://github.com/Maghemaarivazhagan/College-bot",
      live: "#"
    },
    {
      id: 2,
      title: "BugBlaster Ledger",
      focus: "state engineering",
      spec: "ENG // USEREDUCER_MATRIX",
      tech: ["React.js", "JS", "Tailwind"],
      desc: "Created a bug tracking application with log, edit, delete, and priority filters. Used React useReducer hooks to manage complex application state and track bug logs reliably.",
      github: "https://github.com/Maghemaarivazhagan/Bugblaster",
      live: "https://bugblaster1.netlify.app/"
    },
    {
      id: 3,
      title: "Moviedux Platform",
      focus: "interface architecture",
      spec: "SYS // SPA_HOOK_PARSING",
      tech: ["React.js", "JS", "JSON"],
      desc: "Developed a single-page movie search app where users can browse and sort movies by title, genre, or rating. Built with clean, reusable components and native React state hooks.",
      github: "https://github.com/Maghemaarivazhagan/Moviedux",
      live: "#"
    },
    {
      id: 4,
      title: "Chronos Slide Engine",
      focus: "animation runtimes",
      spec: "DOM // HARDWARE_ACCEL_CSS",
      tech: ["JS", "CSS3", "Swiper.js"],
      desc: "Designed a lightweight, smooth card slider for touchscreens and web viewports. Used CSS3 animations and custom touch handlers to build a highly interactive user experience.",
      github: "https://github.com/Maghemaarivazhagan/Image-slider",
      live: "https://maghemaarivazhagan.github.io/Image-slider"
    }
  ];

  return (
    <div className={`w-screen ${isExploded ? 'h-screen min-h-screen lg:max-h-screen overflow-x-hidden overflow-y-auto lg:overflow-y-auto' : 'h-screen max-h-screen overflow-hidden'} bg-[#05060b] text-[#F4F4F6] relative font-sans p-4 sm:p-6 md:p-12 lg:px-20 lg:py-16 pb-32 sm:pb-44 selection:bg-[#D4AF37]/20 selection:text-[#D4AF37]`}>
      <CelestialDust />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[600px] sm:h-[600px] bg-[#D4AF37] opacity-[0.012] blur-[100px] sm:blur-[160px] rounded-full pointer-events-none z-0" />

      <header className="w-full absolute lg:fixed top-0 inset-x-0 p-4 sm:p-6 md:p-10 flex justify-between items-center z-50 bg-gradient-to-b from-[#05060b] via-[#05060b]/90 to-transparent">
        <button 
          onClick={() => navigate("/")} 
          className="font-mono text-[9px] tracking-[0.4em] text-[#8A8C95] hover:text-[#D4AF37] uppercase transition-colors relative z-50 cursor-pointer lg:cursor-none"
        >
          ← ESCAPE // CORE_MATRIX
        </button>
        <span className="font-mono text-[9px] tracking-[0.3em] text-[#D4AF37]/40 uppercase font-bold hidden sm:block">
          REPLICATOR_STAGE // <span className="text-[#D4AF37]">{isExploded ? "DISPERSED" : "CHARGING_CORE"}</span>
        </span>
      </header>


      <div className="max-w-5xl mx-auto pt-16 sm:pt-20 lg:pt-24 relative z-10 min-h-[calc(100vh-6rem)] lg:min-h-[70vh] flex flex-col justify-center">
        
      
        <AnimatePresence>
          {!isExploded && (
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-4 text-center">
              <motion.div
                animate={{ 
                  scale: [1, 1.3, 0.7, 2.5, 0],
                  boxShadow: [
                    "0 0 20px rgba(212,175,55,0.4)",
                    "0 0 50px rgba(212,175,55,0.8)",
                    "0 0 10px rgba(212,175,55,0.2)",
                    "0 0 100px rgba(255,255,255,1)",
                    "0 0 0px rgba(0,0,0,0)"
                  ]
                }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
                className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-tr from-[#D4AF37] to-white rounded-full relative flex items-center justify-center"
              >
                <motion.div 
                  animate={{ rotate: 360, scale: [1, 1.4, 1] }}
                  transition={{ repeat: Infinity, duration: 0.4 }}
                  className="absolute w-24 h-24 sm:w-28 sm:h-28 border border-[#D4AF37]/30 rounded-full border-dashed"
                />
              </motion.div>
              <motion.p 
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="font-mono text-[7px] sm:text-[8px] tracking-[0.4em] sm:tracking-[0.6em] text-[#D4AF37] uppercase mt-8 pl-[0.4em] sm:pl-[0.6em]"
              >
                // INITIALIZING_DETONATION_FUSE
              </motion.p>
            </div>
          )}
        </AnimatePresence>

        {isExploded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="w-full flex flex-col justify-center"
          >
            
            <div className="mb-8 sm:mb-14 border-b border-white/[0.05] pb-4 sm:pb-6">
              <p className="font-mono text-[7px] sm:text-[8px] tracking-[0.5em] text-[#D4AF37] mb-1">// QUADRANT_LEDGER_SYSTEM</p>
              <h1 className="text-2xl sm:text-3xl font-extralight tracking-wide text-white">Project Capsules</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch w-full">
              {projectMatrix.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ 
                    opacity: 0, 
                    scale: 0.5,
                    x: idx % 2 === 0 ? -80 : 80, 
                    y: idx < 2 ? -80 : 80,
                    rotate: idx % 2 === 0 ? -5 : 5
                  }}
                  animate={{ opacity: 1, scale: 1, x: 0, y: 0, rotate: 0 }}
                  transition={{ type: "spring", damping: 20, stiffness: 100, delay: idx * 0.05 }}
                  whileHover={{ y: window.innerWidth >= 1024 ? -6 : 0, scale: window.innerWidth >= 1024 ? 1.01 : 1 }}
                  className="relative group transition-all duration-500 w-full"
                >
                  <div className="absolute inset-0 bg-[#0e1017]/80 backdrop-blur-xl border border-white/[0.06] lg:group-hover:border-[#D4AF37]/40 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-colors duration-500 [clip-path:polygon(0_12px,12px_0,100%_0,100%_calc(100%-12px),calc(100%-12px)_100%,0_100%)]" />
                  
                  <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#D4AF37]/20 lg:group-hover:border-[#D4AF37] transition-colors duration-500" />
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#D4AF37]/20 lg:group-hover:border-[#D4AF37] transition-colors duration-500" />

                  
                  <div className="p-5 sm:p-6 md:p-8 relative z-10 flex flex-col justify-between h-full min-h-[240px] sm:min-h-[260px]">
                    
                    <div className="min-w-0">
                      <div className="flex justify-between items-start gap-4 mb-3">
                        <div className="space-y-0.5 min-w-0">
                          <span className="font-mono text-[7px] tracking-widest text-[#8A8C95]/60 block font-bold truncate">
                            {project.spec}
                          </span>
                          <h3 className="text-lg sm:text-xl font-light text-[#F4F4F6] tracking-wide lg:group-hover:text-[#D4AF37] transition-colors duration-300 truncate">
                            {project.title}
                          </h3>
                        </div>
                        <span className="font-mono text-[7px] sm:text-[8px] text-[#8A8C95]/40 border border-white/5 bg-white/[0.01] px-1.5 sm:px-2 py-0.5 uppercase tracking-wider flex-shrink-0">
                          POD_0{project.id}
                        </span>
                      </div>

                      <p className="text-xs text-[#8A8C95] font-light leading-relaxed mt-3 sm:mt-4 opacity-90 max-w-sm break-words">
                        {project.desc}
                      </p>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-white/[0.04] mt-4 sm:mt-6">
                      <div className="flex flex-wrap gap-1">
                        {project.tech.map((t, i) => (
                          <span key={i} className="font-mono text-[6.5px] sm:text-[7px] tracking-wider text-white/40 bg-white/[0.02] border border-white/5 px-1.5 sm:px-2 py-0.5 rounded flex-shrink-0">
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-5 font-mono text-[8px] tracking-[0.2em] pt-0.5">
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-[#8A8C95] hover:text-white transition-colors flex items-center gap-0.5 cursor-pointer lg:cursor-none">
                          REPOS_SYS ↗
                        </a>
                        {project.live !== "#" && (
                          <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-[#D4AF37]/60 hover:text-[#D4AF37] font-bold transition-colors flex items-center gap-0.5 cursor-pointer lg:cursor-none">
                            LIVE_RADAR ↗
                          </a>
                        )}
                      </div>
                    </div>

                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      <Navbar navExpanded={navExpanded} setNavExpanded={setNavExpanded} />

     
      <style>{`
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

export default Projects;