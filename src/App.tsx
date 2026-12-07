import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShieldAlert } from "lucide-react";

// Components
import CustomCursor from "./components/CustomCursor";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Certifications from "./components/Certifications";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);

  // Simulated premium asset & connection checks loader
  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsLoading(false);
          }, 600); // Small pause for final state view
          return 100;
        }
        // Varied step increments for realistic rendering feel
        const increment = Math.floor(Math.random() * 15) + 5;
        return Math.min(prev + increment, 100);
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Subtle Noise Texture Overlay */}
      <div className="noise-overlay" />

      {/* Modern Cursor Follower (Desktop Only) */}
      <CustomCursor />

      {/* Page Loader Cover */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-50 bg-brand-charcoal text-brand-bg flex flex-col justify-between p-8 md:p-12 font-mono select-none"
          >
            {/* Top metadata row */}
            <div className="flex justify-between items-center text-[10px] text-zinc-500">
              <div className="flex items-center gap-1.5 uppercase font-bold text-brand-red">
                <span className="w-2 h-2 rounded-full bg-brand-red animate-pulse" />
                INITIATING_SECURE_PORTFOLIO
              </div>
              <div>[ VER_2.026_PROD ]</div>
            </div>

            {/* Central Loader Branding */}
            <div className="my-auto text-left max-w-lg">
              <div className="flex items-center gap-3 text-brand-red mb-4">
                <ShieldAlert className="w-8 h-8 animate-bounce" />
                <span className="text-sm font-bold tracking-widest uppercase">SUBIN P. SEC_AUDIT</span>
              </div>
              <h1 className="font-sans text-3xl sm:text-4xl font-black tracking-tighter text-white mb-2 uppercase leading-none">
                SYSTEMS SECURITY & CODE ARCHITECTURE
              </h1>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                Loading secure database modules, penetrative tools indicators, Java game physics, and verified security certs certifications.
              </p>
            </div>

            {/* Bottom Row: Percentage Counter */}
            <div className="border-t border-zinc-800 pt-6 flex justify-between items-end">
              <div className="flex flex-col gap-1">
                <span className="text-[9px] text-zinc-500 uppercase">System Integrity Checked</span>
                <span className="text-xs text-zinc-300">ESTABLISHING CRYPTOGRAPHIC TRUST BOUNDARIES...</span>
              </div>
              
              <div className="flex items-baseline gap-1">
                <span className="font-sans font-black text-6xl sm:text-8xl text-brand-red tracking-tighter">
                  {String(loadingProgress).padStart(3, "0")}
                </span>
                <span className="text-zinc-500 text-sm font-bold">%</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Viewport */}
      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative min-h-screen flex flex-col bg-brand-bg text-brand-charcoal overflow-hidden font-inter"
        >
          {/* Global Header & Nav */}
          <Navigation />

          {/* Decorative Elements on Left & Right Sides representing Swiss Editorial Design (Artistic Flair) */}
          <div className="fixed top-1/2 right-4 -translate-y-1/2 hidden xl:flex flex-col items-center space-y-6 opacity-30 pointer-events-none select-none z-30">
            <div className="w-[1px] h-24 bg-brand-charcoal" />
            <span className="text-[9px] rotate-90 font-mono font-bold tracking-[0.5em] my-12 text-brand-charcoal whitespace-nowrap">EST. MMXXIV</span>
            <div className="w-[1px] h-24 bg-brand-charcoal" />
          </div>

          <div className="fixed top-1/2 left-4 -translate-y-1/2 hidden xl:flex flex-col items-center space-y-6 opacity-30 pointer-events-none select-none z-30">
            <div className="w-[1px] h-24 bg-brand-charcoal" />
            <span className="text-[9px] -rotate-90 font-mono font-bold tracking-[0.5em] my-12 text-brand-charcoal whitespace-nowrap">SECURE SYSTEMS</span>
            <div className="w-[1px] h-24 bg-brand-charcoal" />
          </div>

          {/* Section Framework Assembly */}
          <main className="flex-1 w-full flex flex-col">
            {/* Hero Section Landing */}
            <Hero />

            {/* About Biography & Values */}
            <About />

            {/* Chronological Learning Milestone Timeline */}
            <Experience />

            {/* Technical Capability Grid */}
            <Skills />

            {/* Portfolio Projects Cards & Case Studies */}
            <Projects />

            {/* Verification Badges Section */}
            <Certifications />

            {/* Brutalist Milestone Records */}
            <Achievements />

            {/* Big Contact Form & Direct Links */}
            <Contact />
          </main>

          {/* Editorial Footer Canvas */}
          <Footer />
        </motion.div>
      )}
    </>
  );
}
