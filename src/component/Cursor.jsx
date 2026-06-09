import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const Cursor = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // High-precision tracking coordinates
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Custom spring configurations for organic star fluidity
  const springConfig = { damping: 30, stiffness: 360, mass: 0.5 };
  const starX = useSpring(cursorX, springConfig);
  const starY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    // Detect interaction elements for hover states
    const handleMouseOver = (e) => {
      if (
        e.target.tagName === "BUTTON" || 
        e.target.tagName === "A" || 
        e.target.closest("button") || 
        e.target.closest("a") ||
        e.target.classList.contains("cursor-pointer")
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const handleMouseLeaveGlobal = () => setIsVisible(false);
    const handleMouseEnterGlobal = () => setIsVisible(true);

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeaveGlobal);
    document.addEventListener("mouseenter", handleMouseEnterGlobal);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeaveGlobal);
      document.removeEventListener("mouseenter", handleMouseEnterGlobal);
    };
  }, [isVisible, cursorX, cursorY]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] hidden md:block">
      
      {/* THE CELESTIAL STAR INTERFACE */}
      <motion.div
        style={{
          translateX: starX,
          translateY: starY,
          x: "-50%",
          y: "-50%",
        }}
        animate={{
          scale: isHovered ? 1.6 : 1,
          rotate: isHovered ? 45 : 0,
          color: isHovered ? "#ffffff" : "#D4AF37",
          filter: isHovered 
            ? "drop-shadow(0 0 12px rgba(255,255,255,0.8))" 
            : "drop-shadow(0 0 6px rgba(212,175,55,0.4))",
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 w-8 h-8 flex items-center justify-center mix-blend-screen"
      >
        <svg 
          viewBox="0 0 24 24" 
          fill="currentColor" 
          className="w-full h-full transition-colors duration-300"
        >
          {/* Mathematical 4-pointed dynamic star path */}
          <path d="M12 2C12 2 13 9 13 9C13 9 20 12 20 12C20 12 13 13 13 13C13 13 12 22 12 22C12 22 11 13 11 13C11 13 4 12 4 12C4 12 11 9 11 9C11 9 12 2 12 2Z" />
        </svg>
      </motion.div>

    </div>
  );
};

export default Cursor;