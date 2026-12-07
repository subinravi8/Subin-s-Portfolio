import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";

interface NavItem {
  label: string;
  id: string;
}

const navItems: NavItem[] = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Certifications", id: "certifications" },
  { label: "Contact", id: "contact" },
];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState("about");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Simple, robust intersection checking
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
      
      // Fallback for top of page (hero is not a separate menu item, defaults to about or hero)
      if (window.scrollY < 200) {
        setActiveSection("about");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // offset for sticky nav height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      <header
        id="main-nav-header"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 border-b ${
          isScrolled
            ? "py-3 bg-brand-bg/85 backdrop-blur-md border-brand-border"
            : "py-6 bg-transparent border-transparent"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Left: Branding */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-sans font-bold text-lg md:text-xl tracking-tighter text-brand-charcoal hover:text-brand-red transition-colors flex items-center gap-2 group cursor-pointer"
          >
            <span className="w-2.5 h-2.5 bg-brand-red inline-block rounded-none transition-transform group-hover:scale-125" />
            SUBIN P.
          </button>

          {/* Center: Animated Page Indicator */}
          <div className="hidden lg:flex items-center gap-2 px-4 py-1.5 bg-brand-charcoal/5 border border-brand-border rounded-full text-xs font-mono text-brand-gray tracking-tight uppercase">
            <span className="relative flex h-2 w-2 mr-1">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-red"></span>
            </span>
            <span>Section :</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={activeSection}
                initial={{ y: 8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -8, opacity: 0 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                className="font-bold text-brand-red ml-1"
              >
                {activeSection}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Right: Navigation Items */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="relative py-1 font-sans text-xs lg:text-sm font-medium tracking-tight text-brand-gray hover:text-brand-charcoal transition-colors cursor-pointer"
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeNavLine"
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-red"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
            
            {/* Resume button next to Hire Me */}
            <a
              href="https://docs.google.com/document/d/1t0jjZYtSDpLzJAxyk3wWBrVwZYsLL7idQ-s38lEYRN8/edit?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-1.5 font-sans text-xs font-semibold bg-transparent text-brand-charcoal hover:bg-brand-charcoal hover:text-brand-bg transition-all border border-brand-border rounded-none flex items-center gap-1 cursor-pointer"
            >
              Resume
              <ArrowUpRight className="w-3.5 h-3.5 text-brand-red" />
            </a>

            {/* CTA Anchor button in Navigation */}
            <button
              onClick={() => scrollToSection("contact")}
              className="px-4 py-1.5 font-sans text-xs font-semibold bg-brand-charcoal text-brand-bg hover:bg-brand-red hover:text-white transition-all border border-brand-charcoal rounded-none flex items-center gap-1 cursor-pointer"
            >
              Hire Me
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-brand-charcoal hover:text-brand-red transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed top-0 left-0 w-full h-screen bg-brand-bg z-30 pt-24 px-8 flex flex-col justify-between pb-12"
          >
            <div className="flex flex-col gap-6">
              <div className="font-mono text-xs text-brand-gray border-b border-brand-border pb-2 uppercase tracking-widest">
                Navigation
              </div>
              {navItems.map((item, index) => (
                <motion.button
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="font-sans text-3xl font-bold tracking-tight text-brand-charcoal hover:text-brand-red text-left flex items-center gap-3 cursor-pointer"
                >
                  <span className={`text-sm font-mono ${activeSection === item.id ? "text-brand-red" : "text-brand-border"}`}>
                    0{index + 1}
                  </span>
                  {item.label}
                </motion.button>
              ))}
            </div>

            <div className="border-t border-brand-border pt-6 flex flex-col gap-4">
              <div className="flex justify-between items-center text-xs font-mono text-brand-gray">
                <span>SUBIN P &copy; 2026</span>
                <span>MAHARASHTRA, INDIA</span>
              </div>
              <a
                href="https://docs.google.com/document/d/1t0jjZYtSDpLzJAxyk3wWBrVwZYsLL7idQ-s38lEYRN8/edit?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-brand-charcoal text-brand-bg hover:bg-brand-red hover:text-white text-center font-sans font-bold transition-all flex items-center justify-center gap-2"
              >
                View Resume
                <ArrowUpRight className="w-4 h-4 text-brand-red" />
              </a>
              <button
                onClick={() => scrollToSection("contact")}
                className="w-full py-3 bg-brand-red text-white text-center font-sans font-bold hover:bg-brand-crimson transition-all"
              >
                Let's Collaborate
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
