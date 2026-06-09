import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const CosmeticFrame = ({ children }) => {
  const [isHovered, setIsHovered] = useState(false);
  const luxuryEase = [0.16, 1, 0.3, 1];

  return (
    <div 
      className="relative cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* TARGET LOCK HUD BRACKETS */}
      <AnimatePresence>
        {isHovered && (
          <>
            {/* Top Left Bracket Control */}
            <motion.div
              initial={{ x: 10, y: 10, opacity: 0 }}
              animate={{ x: -4, y: -4, opacity: 1 }}
              exit={{ x: 10, y: 10, opacity: 0 }}
              transition={{ duration: 0.4, ease: luxuryEase }}
              className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-[#D4AF37] z-20 pointer-events-none"
            />
            {/* Top Right Bracket Control */}
            <motion.div
              initial={{ x: -10, y: 10, opacity: 0 }}
              animate={{ x: 4, y: -4, opacity: 1 }}
              exit={{ x: -10, y: 10, opacity: 0 }}
              transition={{ duration: 0.4, ease: luxuryEase }}
              className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-[#D4AF37] z-20 pointer-events-none"
            />
            {/* Bottom Left Bracket Control */}
            <motion.div
              initial={{ x: 10, y: -10, opacity: 0 }}
              animate={{ x: -4, y: -4, opacity: 1 }}
              exit={{ x: 10, y: -10, opacity: 0 }}
              transition={{ duration: 0.4, ease: luxuryEase }}
              className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-[#D4AF37] z-20 pointer-events-none"
            />
            {/* Bottom Right Bracket Control */}
            <motion.div
              initial={{ x: -10, y: -10, opacity: 0 }}
              animate={{ x: 4, y: -4, opacity: 1 }}
              exit={{ x: -10, y: -10, opacity: 0 }}
              transition={{ duration: 0.4, ease: luxuryEase }}
              className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-[#D4AF37] z-20 pointer-events-none"
            />
          </>
        )}
      </AnimatePresence>

      {/* Render the core skill block card inside the tracking grid */}
      {children}
    </div>
  );
};

// =========================================================
// CONCEPT 2: CORNER DATA PIPELINE BOOTSTRAPPER
// =========================================================
export const CornerTelemetry = () => {
  const [ticks, setTicks] = useState("// STREAM // CONNECTED // AZ-90");

  // Soft loop to shift structural telemetry codes quietly in the layout baseline
  useState(() => {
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
      <motion.p key={ticks} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="transition-all">
        {ticks}
      </motion.p>
    </div>
  );
};