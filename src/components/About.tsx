import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Award, Shield, Key, Code, BookOpen, Video, Compass, ArrowUpRight } from "lucide-react";

export default function About() {
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imageContainerRef,
    offset: ["start end", "end start"],
  });

  // Map progress (when element is near the center) to color/grayscale
  const filterStyle = useTransform(
    scrollYProgress,
    [0.15, 0.4, 0.6, 0.85],
    [
      "grayscale(100%) brightness(0.9)",
      "grayscale(0%) brightness(1.05)",
      "grayscale(0%) brightness(1.05)",
      "grayscale(100%) brightness(0.9)",
    ]
  );

  const stats = [
    { value: "8", label: "Security Projects" },
    { value: "Critical Thinking", label: "Analyze Deeply" },
    { value: "Teamwork", label: "Collaboration" },
    { value: "VAPT", label: "Vulnerability Assessment" },
    { value: "Red Teaming", label: "Certified Practice" },
  ];

  const coreValues = [
    {
      icon: Shield,
      title: "Security First",
      desc: "I enjoy discovering vulnerabilities, understanding how they work, and implementing practical fixes to build stronger, more secure applications.",
    },
    {
      icon: Key,
      title: "Hands-on Learning",
      desc: "The best way to learn is by building real projects, experimenting in labs, and solving real-world security challenges.",
    },
    {
      icon: Code,
      title: "Curious by Nature",
      desc: "From analyzing Android apps to exploring web vulnerabilities, I'm always eager to understand how technology works beneath the surface.",
    },
    {
      icon: Video,
      title: "Creative Mindset",
      desc: "Beyond cybersecurity, I enjoy content creation, script writing, video editing, and digital art—combining technical knowledge with creative storytelling.",
    },
    {
      icon: Compass,
      title: "Ethical Exploration",
      desc: "Driven by a constant curiosity to understand how systems tick, breaking them ethically to make them resilient.",
    },
  ];

  return (
    <section
      id="about"
      className="relative py-24 px-6 md:px-12 bg-brand-bg border-b border-brand-border"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Header Block with Line */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-brand-border pb-6 gap-4">
          <div>
            <span className="font-mono text-xs text-brand-red font-bold uppercase tracking-widest">[ 02 / BIOGRAPHY ]</span>
            <h2 className="font-sans text-4xl md:text-5xl font-black tracking-tighter text-brand-charcoal mt-1">
              ABOUT <span className="font-normal italic">Subin Puttantarayil</span>
            </h2>
          </div>
          <p className="font-mono text-xs text-brand-gray uppercase tracking-wider">
            A lil bit about Me
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Visual Portrait Card & Core Values */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            {/* Grayscale Thumbnail / Secondary portrait container */}
            <div className="relative group overflow-hidden border border-brand-border p-3 bg-brand-card">
              <div ref={imageContainerRef} className="aspect-[4/3] overflow-hidden relative">
                <motion.img
                  initial={{ scale: 1.05 }}
                  animate={{ scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  style={{ filter: filterStyle }}
                  src="https://i.ibb.co/rKsKLnX9/Whats-App-Image-2026-08-11-at-9-55-35-AM.jpg"
                  alt="Subin P Grayscale Action Shot"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-red/5 mix-blend-color pointer-events-none" />
              </div>
              <div className="mt-3 flex justify-between items-center text-xs font-mono text-brand-gray">
                <span>[ SUBIN P. ]</span>
                <span>MAHARASHTRA, INDIA</span>
              </div>
            </div>

            {/* Core Values */}
            <div className="flex flex-col gap-6">
              <h3 className="font-sans text-xl font-bold tracking-tight text-brand-charcoal border-b border-brand-border pb-2 flex items-center gap-2">
                <Award className="w-5 h-5 text-brand-red" />
                Core Values
              </h3>
              <div className="flex flex-col gap-5">
                {coreValues.map((val, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-none border border-brand-border flex items-center justify-center bg-brand-card shrink-0 text-brand-red">
                      <val.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-sans text-sm font-bold text-brand-charcoal mb-0.5">{val.title}</h4>
                      <p className="text-xs text-brand-gray leading-relaxed">{val.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Bio, Education, Stats */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            
            {/* Biography */}
            <div className="flex flex-col gap-4">
              <p className="font-sans text-lg md:text-xl font-medium tracking-tight text-brand-charcoal leading-relaxed">
                "Coffee in one hand, Burp Suite in the other, and a curiosity for breaking things—ethically, of course."
              </p>
              <p className="text-brand-gray text-sm sm:text-base leading-relaxed">
                I'm a cybersecurity engineer who enjoys finding vulnerabilities before attackers do and turning insecure applications into secure ones. My interests include penetration testing, Android security, web security, secure application development, and Java programming. I love understanding how systems work, breaking them ethically, and making them stronger.
              </p>
              <p className="text-brand-gray text-sm sm:text-base leading-relaxed">
                Outside of cybersecurity, I'm a creative person at heart. I enjoy content creation, script writing, video editing, and digital art, where I get to turn ideas into engaging visuals and stories. I'm also an active dancer, and performing on stage has taught me confidence, discipline, and teamwork—qualities I bring into every project I work on.
              </p>
              <p className="text-brand-gray text-sm sm:text-base leading-relaxed">
                Whether I'm securing applications, building new projects, editing videos, or creating something from scratch, I'm always excited to learn, create, and take on new challenges.
              </p>


            </div>

            {/* Education & Learning Background */}
            <div className="border border-brand-border p-6 bg-brand-card relative">
              {/* Corner decorative bracket */}
              <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-brand-red" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-brand-red" />

              <h3 className="font-sans text-sm font-bold tracking-wider text-brand-charcoal uppercase mb-4 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-brand-red" />
                Education & Academic
              </h3>
              <div className="flex flex-col gap-4">
                <div className="border-l-2 border-brand-red pl-4 py-1">
                  <div className="flex justify-between items-baseline flex-wrap">
                    <h4 className="font-sans text-sm font-bold text-brand-charcoal">Cybersecurity & Ethical Hacking</h4>
                    <span className="font-mono text-[10px] text-brand-gray">Ongoing</span>
                  </div>
                  <p className="text-xs text-brand-gray mt-0.5">Boston Institute of Analytics (BIA)</p>
                </div>
                <div className="border-l-2 border-brand-border pl-4 py-1">
                  <div className="flex justify-between items-baseline flex-wrap">
                    <h4 className="font-sans text-sm font-bold text-brand-charcoal">B.Tech in Computer Engineering</h4>
                    <span className="font-mono text-[10px] text-brand-gray">2022 - 2026</span>
                  </div>
                  <p className="text-xs text-brand-gray mt-0.5">Pillai College of Engineering</p>
                </div>
              </div>
            </div>

            {/* Statistics Section */}
            <div className="flex flex-col gap-4">
              <h3 className="font-sans text-xs font-bold tracking-widest text-brand-gray uppercase">
                // BENCHMARKS
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {stats.map((stat, idx) => {
                  const isLongValue = stat.value.length > 6;
                  return (
                    <motion.div
                      key={idx}
                      whileHover={{ y: -4, borderColor: "var(--color-brand-red)" }}
                      className="p-3 sm:p-4 border border-brand-border bg-brand-card text-center flex flex-col justify-center items-center min-h-[110px] transition-all overflow-hidden"
                    >
                      <span
                        className={`font-sans font-black text-brand-red block tracking-tight leading-tight break-words w-full ${
                          isLongValue ? "text-sm sm:text-base" : "text-2xl sm:text-3xl"
                        }`}
                        style={idx === 3 ? { fontSize: "30px" } : undefined}
                      >
                        {stat.value}
                      </span>
                      <span className="font-mono text-[9px] text-brand-gray uppercase tracking-tight mt-1.5 leading-tight break-words w-full">
                        {stat.label}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
