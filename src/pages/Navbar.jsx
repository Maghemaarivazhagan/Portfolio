import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom"; // Hook injection

const Navbar = ({ navExpanded, setNavExpanded }) => {
  const luxuryEase = [0.16, 1, 0.3, 1];
  const navigate = useNavigate();
  const location = useLocation();

  // Maps navigation paths directly to layout names
  const navItems = [
    { path: "/", name: "Home" },
    { path: "/skills", name: "Things I Know" },
    { path: "/projects", name: "Projects" },
    { path: "/experience", name: "Experience" },
    { path: "/education", name: "Education" },
    { path: "/contact", name: "Profile" }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.6, duration: 1.2, ease: luxuryEase }}
      className="fixed bottom-6 md:bottom-8 inset-x-0 flex justify-center z-50 px-4"
    >
      <div className="relative flex items-center justify-center max-w-full">
        
        {/* ACCRETION DISC SHADOWS */}
        <motion.div
          animate={{ 
            rotate: 360,
            scale: navExpanded ? 1.5 : [1, 1.15, 1],
            opacity: navExpanded ? 0 : [0.3, 0.6, 0.3]
          }}
          transition={{ 
            rotate: { repeat: Infinity, duration: 5, ease: "linear" },
            scale: navExpanded ? { duration: 0.5 } : { repeat: Infinity, duration: 2.5, ease: "easeInOut" },
            opacity: navExpanded ? { duration: 0.2 } : { repeat: Infinity, duration: 2.5, ease: "easeInOut" }
          }}
          className="absolute w-14 h-14 rounded-full border border-dashed border-[#D4AF37] pointer-events-none"
        />

        {/* MAIN SINGULARITY CAPSULE */}
        <motion.nav 
          layout
          transition={{ duration: 0.6, ease: luxuryEase }}
          style={{ borderRadius: "9999px" }}
          onClick={() => !navExpanded && setNavExpanded(true)}
          className={`bg-[#05060b]/95 border border-white/10 backdrop-blur-xl flex items-center cursor-pointer select-none relative max-w-[calc(100vw-2rem)] md:max-w-none
            ${navExpanded 
              ? "px-3 h-12 gap-2 shadow-[0_24px_50px_rgba(0,0,0,0.8)]" 
              : "w-10 h-10 shadow-[0_0_25px_rgba(212,175,55,0.25)] hover:shadow-[0_0_35px_rgba(212,175,55,0.6)] hover:border-[#D4AF37]/50 transition-all duration-500"
            }`}
        >
          
          {/* THE HOLE TRIGGER CORE */}
          <motion.div 
            layout
            onClick={(e) => {
              if (navExpanded) {
                e.stopPropagation(); // Prevents layout bubbling
                setNavExpanded(false);
              }
            }}
            className={`rounded-full flex items-center justify-center shrink-0 transition-all duration-500
              ${navExpanded ? "w-7 h-7 bg-white/5 hover:bg-white/10 text-[#D4AF37] cursor-pointer" : "w-full h-full bg-[#090A10]"}`}
          >
            {navExpanded ? (
              <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <motion.div 
                animate={{ 
                  scale: [1, 1.4, 1],
                  boxShadow: ["0 0 10px #D4AF37", "0 0 22px #D4AF37", "0 0 10px #D4AF37"]
                }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="w-2.5 h-2.5 bg-[#D4AF37] rounded-full" 
              />
            )}
          </motion.div>

          {/* LINK ELEMENT TRACK */}
          <AnimatePresence>
            {navExpanded && (
              <motion.div 
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3, delay: 0.05 }}
                className="flex items-center gap-1 pr-1 overflow-x-auto overflow-y-hidden whitespace-nowrap max-w-[calc(100vw-5.5rem)] md:max-w-none scrollbar-none"
                style={{ WebkitOverflowScrolling: "touch" }}
              >
                {navItems.map((item) => (
                  <button
                    key={item.path}
                    onClick={(e) => {
                      e.stopPropagation(); // Stops core event triggers
                      setNavExpanded(false);
                      navigate(item.path); // Fire React Router redirect pipeline
                    }}
                    className={`font-mono text-[9px] sm:text-[10px] tracking-wider px-2.5 sm:px-3 py-1.5 rounded-full uppercase transition-all duration-300 flex-shrink-0 cursor-pointer ${
                      location.pathname === item.path 
                        ? "text-[#090A10] bg-[#D4AF37] font-medium" 
                        : "text-[#8A8C95] hover:text-[#F4F4F6] hover:bg-white/[0.03]"
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>

      </div>
      
      {/* CSS Utility to cleanly mask the inner tracker overflow bars on mobile layout views */}
      <style>{`
        .scrollbar-none::-webkit-scrollbar { display: none; }
        .scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </motion.div>
  );
};

export default Navbar;