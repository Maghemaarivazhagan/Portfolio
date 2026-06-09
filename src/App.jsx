import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Home from "./pages/Home";
import Content from "./pages/content";
import Skills from "./pages/Skills";
import Experience from "./pages/Experience"; // Added
import Education from "./pages/Education";   // Added
import Contact from "./pages/Contact";     // Added
import Cursor from "./component/Cursor";
import Projects from "./pages/Projects";
function AnimatedRoutes({ showIntro, setShowIntro }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      {showIntro ? (
        <Home key="loader" onComplete={() => setShowIntro(false)} />
      ) : (
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Content />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/education" element={<Education />} />
          <Route path="/contact" element={<Contact />} />
           <Route path="/projects" element={<Projects />} />
          {/* We can build out your customized Projects page route next! */}
        </Routes>
      )}
    </AnimatePresence>
  );
}

function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <Router>
      <AnimatedRoutes showIntro={showIntro} setShowIntro={setShowIntro} />
      <Cursor />
    </Router>
  );
}

export default App;