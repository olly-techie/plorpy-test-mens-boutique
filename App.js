import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import CaseStudies from './pages/CaseStudies';
import About from './pages/About';
import Contact from './pages/Contact';

// Safe localStorage helper
const readStore = (k, fb) => {
  try {
    const v = localStorage.getItem(k);
    return v ?? fb;
  } catch {
    return fb;
  }
};

export default function App() {
  const [isDark, setIsDark] = useState(() => readStore('theme', 'dark') === 'dark');

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {}
  };

  return (
    <div
      className={`min-h-screen ${isDark ? '' : 'invert'} bg-[#0e0d0b] text-[#f5f4ef] font-sans selection:bg-[#c5a880] selection:text-black`}
    >
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
import "./plorpy/PlorpyBadge";
