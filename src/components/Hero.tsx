import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, ShieldCheck, Cpu } from "lucide-react";

export default function Hero() {
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imageContainerRef,
    offset: ["start end", "end start"],
  });

  const filterStyle = useTransform(
    scrollYProgress,
    [0.15, 0.35, 0.65, 0.85],
    [
      "grayscale(100%) brightness(0.9)",
      "grayscale(0%) brightness(1.05)",
      "grayscale(0%) brightness(1.05)",
      "grayscale(100%) brightness(0.9)",
    ]
  );

  const scrollToProjects = () => {
    const element = document.getElementById("projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 px-6 md:px-12 flex flex-col justify-between overflow-hidden border-b border-brand-border"
    >
      {/* Structural grid overlay lines - very subtle */}
      <div className="absolute inset-0 grid grid-cols-2 md:grid-cols-4 pointer-events-none opacity-[0.15]">
        <div className="border-r border-brand-charcoal h-full" />
        <div className="border-r border-brand-charcoal h-full" />
        <div className="border-r border-brand-charcoal h-full" />
        <div className="h-full" />
      </div>

      <div className="max-w-[1200px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10 my-auto">
        {/* Left Side: Copy and Typography */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          {/* Overlapping Brutalist Headings */}
          <div className="relative select-none leading-none mb-12 sm:mb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative text-[42px] sm:text-7xl md:text-8xl font-black tracking-tighter text-brand-charcoal"
            >
              CYBERSECURITY
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter -mt-1.5 sm:-mt-3 ml-6 sm:ml-12"
              style={{
                WebkitTextStroke: "1.5px var(--color-brand-charcoal)",
                color: "rgba(27, 27, 27, 0.08)",
              }}
            >
              ENGINEER
            </motion.div>


          </div>

          {/* Professional Introduction paragraph */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="max-w-[500px] text-brand-gray text-sm sm:text-base leading-relaxed mb-8"
          >
            Hi, I'm <strong className="text-brand-charcoal font-bold">Subin</strong>. A Cybersecurity Engineer passionate about identifying vulnerabilities, strengthening applications, and building secure digital solutions. I specialize in Penetration Testing, Application Security, Web Security, and Red Teaming, combining an attacker's mindset with a developer's approach to create technology that's secure by design.
          </motion.div>

          {/* CTA Buttons with Rotating Stamp next to it */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex items-center gap-4 sm:gap-6 flex-wrap"
          >
            <a
              href="https://tryhackme.com/p/cyberbin"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-brand-charcoal text-brand-bg hover:bg-brand-red hover:text-white transition-all text-sm font-semibold tracking-tight border border-brand-charcoal rounded-none flex items-center gap-2 group cursor-pointer"
            >
              TryHackMe Profile
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {/* Rotating Stamp Badge right next to the button */}
            <div className="relative bg-brand-bg/90 backdrop-blur-sm rounded-full p-1.5 border border-brand-border shadow-sm flex-shrink-0">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-full h-full animate-spin-slow">
                  <path
                    id="badgePath"
                    d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    fill="transparent"
                  />
                  <text className="text-[7.5px] font-mono tracking-[0.16em] uppercase fill-brand-charcoal font-bold">
                    <textPath href="#badgePath">
                      • PENETRATION TESTER • PENETRATION TESTER • PENETRATION TESTER • PENETRATION TESTER
                    </textPath>
                  </text>
                </svg>
                {/* Central small icon */}
                <div className="absolute inset-0 m-auto w-8 h-8 rounded-full bg-brand-charcoal flex items-center justify-center border border-brand-red">
                  <Cpu className="w-3.5 h-3.5 text-white" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Portrait and Rotating stamp */}
        <div className="lg:col-span-5 relative flex justify-center lg:justify-end mt-12 lg:mt-0">
          <div ref={imageContainerRef} className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-[3/4] border-4 border-brand-charcoal shadow-[12px_12px_0px_0px_#1B1B1B] overflow-hidden group">
            {/* Grayscale portrait that becomes colored on hover */}
            <motion.img
              initial={{ scale: 1.05 }}
              animate={{ scale: 1 }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              style={{ filter: filterStyle }}
              src="https://i.ibb.co/gMtLW85k/profile-pic.jpg"
              alt="Subin P Portrait"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            
            {/* Elegant overlay card containing some core specializations */}
            <div className="absolute bottom-3 left-3 right-3 bg-brand-bg/95 backdrop-blur-md border border-brand-border p-3 flex justify-between items-center z-10">
              <div className="flex flex-col">
                <span className="font-sans text-xl md:text-2xl font-black text-[#a90f0f] leading-none block">Subin P</span>
                <span className="font-sans text-[11px] md:text-xs text-brand-gray mt-1.5 flex items-center gap-1">
                  Specialization <span className="font-mono font-extrabold text-brand-red bg-brand-red/10 px-1.5 py-0.5 text-[10px] md:text-[11px] tracking-wider uppercase">Jr Pentester</span>
                </span>
              </div>
              <ShieldCheck className="w-5 h-5 text-brand-red flex-shrink-0" />
            </div>
          </div>
        </div>
      </div>

      {/* Hero Bottom Bar */}
      <div className="max-w-[1200px] w-full mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between border-t border-brand-border pt-8 mt-12 gap-4 text-xs font-mono text-brand-gray z-10">
        <div className="flex items-center gap-4">
          <span>[ 01 / INDEX ]</span>
          <span className="text-brand-border">|</span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Open to Cybersecurity Opportunities
          </span>
        </div>
        <div className="flex items-center gap-1 cursor-pointer group" onClick={scrollToProjects}>
          <span>Scroll to explore</span>
          <ArrowDown className="w-3.5 h-3.5 text-brand-red animate-bounce" />
        </div>
      </div>
    </section>
  );
}
