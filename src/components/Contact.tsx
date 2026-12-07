import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, FileText, MapPin, Send, CheckCircle2, ShieldCheck, Linkedin, Github, Instagram } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const response = await fetch("https://formspree.io/f/mkolqrpl", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio Contact: ${formData.name}`
        })
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
      } else {
        const data = await response.json();
        if (data && data.errors) {
          setErrorMsg(data.errors.map((err: any) => err.message).join(", "));
        } else {
          setErrorMsg("Transmission failed. Please verify your inputs and try again.");
        }
      }
    } catch (err) {
      console.error("Formspree submission error:", err);
      setErrorMsg("Network failure. Please email subinravi88@gmail.com directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 px-6 md:px-12 bg-brand-bg border-b border-brand-border overflow-hidden"
    >
      {/* Background large outlined typography behind content */}
      <div className="absolute right-0 bottom-0 select-none pointer-events-none opacity-[0.03] text-[150px] md:text-[250px] font-black tracking-tighter leading-none text-brand-charcoal uppercase">
        SECURE
      </div>

      <div className="max-w-[1200px] mx-auto">
        {/* Giant Layout Header similar to reference */}
        <div className="relative mb-16 leading-none select-none">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-6xl sm:text-8xl md:text-9xl font-black tracking-tighter text-brand-charcoal"
          >
            CONTACT
          </motion.h2>
          <motion.h2
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter ml-12 sm:ml-24 mt-2"
            style={{
              WebkitTextStroke: "1px var(--color-brand-charcoal)",
              color: "transparent"
            }}
          >
            ME<span className="text-brand-red font-black text-6xl sm:text-8xl md:text-9xl ml-1">.</span>
          </motion.h2>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left: Contact Info details */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <p className="font-sans text-lg text-brand-gray leading-relaxed">
              Have a security role, a codebase that needs dynamic hardening, or a custom development project? Get in touch and let's construct a secure experience.
            </p>

            {/* Direct Channels */}
            <div className="flex flex-col gap-4 border-t border-brand-border pt-6">
              
              {/* Email Address */}
              <div className="flex items-center gap-4 p-3 border border-brand-border bg-brand-card hover:border-brand-red transition-all group">
                <div className="w-10 h-10 rounded-none border border-brand-border flex items-center justify-center text-brand-charcoal group-hover:text-brand-red group-hover:bg-brand-bg transition-all">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-mono text-[9px] text-brand-gray uppercase block font-bold">Email Channel</span>
                  <a href="mailto:subinravi88@gmail.com" target="_blank" rel="noopener noreferrer" className="font-sans text-sm font-bold text-brand-charcoal hover:text-brand-red transition-colors">
                    subinravi88@gmail.com
                  </a>
                </div>
              </div>

              {/* Physical Location */}
              <div className="flex items-center gap-4 p-3 border border-brand-border bg-brand-card hover:border-brand-red transition-all group">
                <div className="w-10 h-10 rounded-none border border-brand-border flex items-center justify-center text-brand-charcoal group-hover:text-brand-red group-hover:bg-brand-bg transition-all">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-mono text-[9px] text-brand-gray uppercase block font-bold">Active Deployment</span>
                  <a href="https://maps.google.com/?q=Mumbai,+Maharashtra,+India" target="_blank" rel="noopener noreferrer" className="font-sans text-sm font-bold text-brand-charcoal hover:text-brand-red transition-colors">
                    Mumbai, Maharashtra, India
                  </a>
                </div>
              </div>

              {/* Social Channels */}
              <div className="flex flex-col gap-3 mt-2">
                <span className="font-mono text-[9px] text-brand-gray uppercase font-bold tracking-widest block">Secure Access Linkports</span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <a
                    href="https://tryhackme.com/p/cyberbin"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-2 p-3 border border-brand-border bg-brand-card hover:border-brand-red transition-all group text-center"
                  >
                    <div className="w-8 h-8 rounded-none border border-brand-border flex items-center justify-center text-brand-charcoal group-hover:text-brand-red group-hover:bg-brand-bg transition-all">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-[9px] text-brand-gray uppercase font-bold group-hover:text-brand-red transition-colors">TryHackMe</span>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/subinnnn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-2 p-3 border border-brand-border bg-brand-card hover:border-brand-red transition-all group text-center"
                  >
                    <div className="w-8 h-8 rounded-none border border-brand-border flex items-center justify-center text-brand-charcoal group-hover:text-brand-red group-hover:bg-brand-bg transition-all">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-[9px] text-brand-gray uppercase font-bold group-hover:text-brand-red transition-colors">LinkedIn</span>
                  </a>

                  <a
                    href="https://github.com/subinravi8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-2 p-3 border border-brand-border bg-brand-card hover:border-brand-red transition-all group text-center"
                  >
                    <div className="w-8 h-8 rounded-none border border-brand-border flex items-center justify-center text-brand-charcoal group-hover:text-brand-red group-hover:bg-brand-bg transition-all">
                      <Github className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-[9px] text-brand-gray uppercase font-bold group-hover:text-brand-red transition-colors">GitHub</span>
                  </a>

                  <a
                    href="https://www.instagram.com/_subiiinnn__?utm_source=qr&igsh=MXh1dXRyN2Nhbm94Yw=="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-2 p-3 border border-brand-border bg-brand-card hover:border-brand-red transition-all group text-center"
                  >
                    <div className="w-8 h-8 rounded-none border border-brand-border flex items-center justify-center text-brand-charcoal group-hover:text-brand-red group-hover:bg-brand-bg transition-all">
                      <Instagram className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-[9px] text-brand-gray uppercase font-bold group-hover:text-brand-red transition-colors">Instagram</span>
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Right: Message Form with States */}
          <div className="lg:col-span-7">
            <div className="border border-brand-border bg-brand-card p-6 sm:p-8 relative">
              {/* Top corner decor */}
              <div className="absolute top-0 right-0 w-3 h-3 bg-brand-red" />

              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5"
                  >
                    <div className="border-b border-brand-border pb-2 mb-2">
                      <h3 className="font-sans text-base font-bold text-brand-charcoal uppercase tracking-wider flex items-center gap-1.5">
                        <ShieldCheck className="w-5 h-5 text-brand-red" />
                        Secure Dispatch Terminal
                      </h3>
                      <span className="font-mono text-[9px] text-brand-gray">
                        Messages are processed directly & securely.
                      </span>
                    </div>

                    {/* Name Input */}
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-[10px] text-brand-gray uppercase tracking-widest font-bold">
                        [ NAME ]
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. John Doe"
                        className="w-full px-4 py-3 bg-brand-bg border border-brand-border text-brand-charcoal text-sm focus:outline-none focus:border-brand-red rounded-none font-sans"
                      />
                    </div>

                    {/* Email Input */}
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-[10px] text-brand-gray uppercase tracking-widest font-bold">
                        [ EMAIL ]
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. john@domain.com"
                        className="w-full px-4 py-3 bg-brand-bg border border-brand-border text-brand-charcoal text-sm focus:outline-none focus:border-brand-red rounded-none font-sans"
                      />
                    </div>

                    {/* Message Input */}
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-[10px] text-brand-gray uppercase tracking-widest font-bold">
                        [ MESSAGE ]
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Enter vulnerability description, scope requirements, or collaboration goals..."
                        className="w-full px-4 py-3 bg-brand-bg border border-brand-border text-brand-charcoal text-sm focus:outline-none focus:border-brand-red rounded-none font-sans resize-none"
                      />
                    </div>

                    {/* Error Message Display */}
                    {errorMsg && (
                      <div className="p-3 bg-red-50 border border-brand-red text-brand-red font-mono text-xs">
                        [!] TRANSMISSION FAILURE: {errorMsg}
                      </div>
                    )}

                    {/* Send Action */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-brand-charcoal text-brand-bg hover:bg-brand-red hover:text-white transition-all text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 rounded-none cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-brand-bg border-t-brand-red rounded-full animate-spin mr-1" />
                          DISPATCHING SECURE NODE...
                        </>
                      ) : (
                        <>
                          TRANSMIT MESSAGE
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-card"
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", damping: 25 }}
                    className="flex flex-col items-center justify-center text-center py-10"
                  >
                    <div className="w-16 h-16 rounded-none border-2 border-emerald-500 bg-emerald-50 flex items-center justify-center text-emerald-600 mb-6 animate-pulse">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <span className="font-mono text-xs text-brand-red font-bold uppercase tracking-widest mb-1">
                      Transmission Success
                    </span>
                    <h3 className="font-sans text-2xl font-black text-brand-charcoal tracking-tight mb-2">
                      Secure Payload Dispatched
                    </h3>
                    <p className="text-sm text-brand-gray max-w-[340px] leading-relaxed mb-6">
                      Thank you! Your message has been processed successfully and sent directly to <strong className="text-brand-charcoal">subinravi88@gmail.com</strong>. No external application is required.
                    </p>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setErrorMsg("");
                      }}
                      className="px-6 py-2 border border-brand-border hover:bg-brand-charcoal hover:text-brand-bg transition-colors font-mono text-xs"
                    >
                      Reset terminal [ ESC ]
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
