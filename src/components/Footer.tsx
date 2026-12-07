import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { label: "About", id: "about" },
    { label: "Projects", id: "projects" },
    { label: "Skills", id: "skills" },
    { label: "Experience", id: "experience" },
    { label: "Certifications", id: "certifications" },
    { label: "Contact", id: "contact" },
  ];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <footer
      id="main-footer"
      className="bg-brand-footer text-brand-footer-text py-16 px-6 md:px-12 border-t border-brand-charcoal select-none"
    >
      <div className="max-w-[1200px] mx-auto flex flex-col gap-12">
        {/* Top bar of Footer */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-b border-zinc-800 pb-10">
          <div>
            <h3 className="font-sans font-black text-3xl md:text-4xl tracking-tighter text-white flex items-center gap-2">
              <span className="w-3 h-3 bg-brand-red rounded-none" />
              SUBIN P.
            </h3>
            <p className="font-mono text-xs md:text-sm text-zinc-300 mt-2 uppercase tracking-widest">
              Penetration Tester
            </p>
          </div>

          {/* Quick links */}
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-mono">
            {navLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-zinc-400 hover:text-brand-red transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Middle row: Brand text & social links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-xs text-zinc-500 leading-relaxed max-w-sm">
              Designed with a Swiss Grid composition and Modern Brutalist elements. Hand-built with pure React and Tailwind CSS v4.
            </p>
          </div>
          
          {/* Social icons/links */}
          <div className="flex flex-wrap justify-start md:justify-end gap-4 font-mono text-xs">
            <a
              href="https://tryhackme.com/p/cyberbin"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 border border-zinc-800 text-zinc-400 hover:text-white hover:border-white transition-all"
            >
              TRYHACKME
            </a>
            <a
              href="https://www.linkedin.com/in/subinnnn"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 border border-zinc-800 text-zinc-400 hover:text-white hover:border-white transition-all"
            >
              LINKEDIN
            </a>
            <a
              href="https://github.com/subinravi8"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 border border-zinc-800 text-zinc-400 hover:text-white hover:border-white transition-all"
            >
              GITHUB
            </a>
            <a
              href="https://www.instagram.com/_subiiinnn__?utm_source=qr&igsh=MXh1dXRyN2Nhbm94Yw=="
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 border border-zinc-800 text-zinc-400 hover:text-white hover:border-white transition-all"
            >
              INSTAGRAM
            </a>
            <a
              href="mailto:subinravi88@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 border border-zinc-800 text-zinc-400 hover:text-white hover:border-white transition-all"
            >
              EMAIL
            </a>
          </div>
        </div>

        {/* Bottom bar: Copyright & Back-to-top */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono text-zinc-500 border-t border-zinc-900 pt-8 mt-4">
          <div className="flex items-center gap-1.5">
            <span>Made with ❤️ by Subin P</span>
            <span>•</span>
            <span>&copy; {new Date().getFullYear()} All Rights Secured</span>
          </div>

          <button
            onClick={scrollUp}
            className="flex items-center gap-1.5 px-3 py-1 bg-zinc-900 hover:bg-brand-red hover:text-white text-zinc-400 transition-colors cursor-pointer"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}
