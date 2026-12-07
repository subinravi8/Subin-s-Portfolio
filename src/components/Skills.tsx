import { motion } from "motion/react";
import { ShieldAlert, Terminal, Laptop, Paintbrush, Cpu, Users, Target } from "lucide-react";

interface SkillCategory {
  title: string;
  icon: any;
  skills: { name: string; level: string }[];
  accent: string;
}

const skillCategories: SkillCategory[] = [
  {
    title: "Security Tools",
    icon: ShieldAlert,
    accent: "bg-brand-red",
    skills: [
      { name: "Burp Suite", level: "Average" },
      { name: "Nmap", level: "Average" },
      { name: "Metasploit", level: "Average" },
      { name: "MobSF", level: "Basics" },
      { name: "OpenVAS/GVM", level: "Beginner" },
      { name: "WireShark", level: "Average" },
      { name: "SQLMap", level: "Average" },
      { name: "semgrep", level: "Beginner" },
      { name: "MCU Boot", level: "Beginner" },
      { name: "ModSecurity", level: "Beginner" },
      { name: "John the Ripper", level: "Beginner" },
    ],
  },
  {
    title: "Security Domain",
    icon: Target,
    accent: "bg-brand-charcoal",
    skills: [
      { name: "Web Application Pentesting", level: "Advanced" },
      { name: "Network Pentesting", level: "Intermediate" },
      { name: "Active Directory Enumeration", level: "Intermediate" },
      { name: "API Pentesting", level: "Intermediate" },
      { name: "Red Teaming", level: "Intermediate" },
      { name: "Social Engineering", level: "Intermediate" },
      { name: "WAF Bypass", level: "Intermediate" },
      { name: "VAPT", level: "Advanced" },
    ],
  },
  {
    title: "Operating Systems",
    icon: Terminal,
    accent: "bg-brand-crimson",
    skills: [
      { name: "Kali Linux", level: "Advanced" },
      { name: "Windows", level: "Intermediate" },
      { name: "Ubuntu", level: "Intermediate" },
      { name: "Parrot OS", level: "Beginner" },
      { name: "BlackArch Linux", level: "Learning" },
      { name: "Athena OS", level: "Learning" },
    ],
  },
  {
    title: "Professional Skills",
    icon: Users,
    accent: "bg-zinc-600",
    skills: [
      { name: "Problem Solving", level: "Intermediate" },
      { name: "Critical Thinking", level: "Intermediate" },
      { name: "Communication", level: "Advanced" },
      { name: "Leadership", level: "Advanced" },
      { name: "Teamwork", level: "Advanced" },
    ],
  },
  {
    title: "Creative Skills",
    icon: Paintbrush,
    accent: "bg-amber-600",
    skills: [
      { name: "Photoshop", level: "Beginner" },
      { name: "Premiere Pro", level: "Intermediate" },
      { name: "Content Creation", level: "Intermediate" },
      { name: "Canva Pro", level: "Intermediate" },
      { name: "Adobe Audition", level: "Beginner" },
      { name: "Dance", level: "Intermediate" },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-24 px-6 md:px-12 bg-brand-bg border-b border-brand-border"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-brand-border pb-6 gap-4">
          <div>
            <span className="font-mono text-xs text-brand-red font-bold uppercase tracking-widest">[ 03 / CAPABILITIES ]</span>
            <h2 className="font-sans text-4xl md:text-5xl font-black tracking-tighter text-brand-charcoal mt-1">
              Skills
            </h2>
          </div>
          <p className="font-mono text-xs text-brand-gray uppercase tracking-wider">
            Skills that i have 
          </p>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, idx) => {
            const IconComponent = cat.icon;
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -6, boxShadow: "0 10px 30px -15px rgba(0,0,0,0.1)" }}
                transition={{ duration: 0.3 }}
                className="border border-brand-border bg-brand-card p-6 flex flex-col justify-between relative group rounded-none"
              >
                {/* Thin top accent strip */}
                <div className={`absolute top-0 left-0 w-full h-[3px] ${cat.accent}`} />

                <div>
                  {/* Category Title */}
                  <div className="flex items-center justify-between border-b border-brand-border pb-4 mb-5">
                    <h3 className="font-sans text-lg font-bold text-brand-charcoal tracking-tight group-hover:text-brand-red transition-colors flex items-center gap-2">
                      <IconComponent className="w-5 h-5 text-brand-red" />
                      {cat.title}
                    </h3>
                    <span className="font-mono text-[9px] text-brand-gray border border-brand-border px-1.5 py-0.5 bg-brand-bg rounded-none">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Skills List inside Category */}
                  <div className="flex flex-col gap-3.5">
                    {cat.skills.map((skill, sIdx) => (
                      <div key={sIdx} className="flex flex-col gap-1.5">
                        <div className="flex justify-between items-center text-xs font-mono">
                          <span className="text-brand-charcoal font-medium">{skill.name}</span>
                          <span className="text-brand-gray text-[10px]">{skill.level}</span>
                        </div>
                        {/* Progress Bar */}
                        <div className="w-full h-[3px] bg-brand-bg overflow-hidden relative">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{
                              width:
                                skill.level.endsWith("%")
                                  ? skill.level
                                  : skill.level === "Expert"
                                  ? "95%"
                                  : skill.level === "Advanced"
                                  ? "80%"
                                  : (skill.level === "Intermediate" || skill.level === "Average")
                                  ? "60%"
                                  : (skill.level === "Basics" || skill.level === "Beginner")
                                  ? "40%"
                                  : skill.level === "Learning"
                                  ? "25%"
                                  : "50%",
                            }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: sIdx * 0.08 }}
                            className={`h-full ${
                              skill.level === "Expert"
                                ? "bg-brand-red"
                                : "bg-brand-charcoal"
                            }`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Decorative Bottom Corner Icon */}
                <div className="mt-8 flex justify-end items-center text-brand-border group-hover:text-brand-red/40 transition-colors">
                  <Cpu className="w-4 h-4" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
