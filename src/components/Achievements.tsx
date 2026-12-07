import { motion } from "motion/react";
import { Sparkles, Users, ShieldAlert, Github, Palette } from "lucide-react";

interface Achievement {
  id: string;
  countText: string;
  title: string;
  description: string;
  icon: any;
  subLabel: string;
}

const achievementsData: Achievement[] = [
  {
    id: "cyber-proj",
    countText: "8",
    title: "Security Projects",
    description: "Conducted security assessments, vulnerability remediation steps, and secure coding pipelines for mobile, web, and network-level ecosystems.",
    icon: ShieldAlert,
    subLabel: "Offensive Auditing"
  },
  {
    id: "git-contribs",
    countText: "Active",
    title: "Active GitHub",
    description: "Publishing secure scripts, local exploit proofs, Java game loop architectures, and maintaining active documentation repositories.",
    icon: Github,
    subLabel: "Open Source Commits"
  },
  {
    id: "dance",
    countText: "5",
    title: "Group Dance Awards",
    description: "Member of Recross Dance Crew. Honored with state-level choreography and college-level dance group awards. Balancing technical engineering with intense rhythmic execution.",
    icon: Sparkles,
    subLabel: "Creative Expression"
  },
  {
    id: "audience",
    countText: "500+",
    title: "Audience Performance",
    description: "Performed live choreography on stage in front of crowds of over 500+ audience members, demonstrating strong public confidence and coordination.",
    icon: Users,
    subLabel: "Public Execution"
  },
  {
    id: "creative-media",
    countText: "EXP",
    title: "Creative Media",
    description: "Experienced in script writing, digital art, and video editing.",
    icon: Palette,
    subLabel: "Production & Art"
  }
];

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="relative py-24 px-6 md:px-12 bg-brand-bg border-b border-brand-border"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-brand-border pb-6 gap-4">
          <div>
            <span className="font-mono text-xs text-brand-red font-bold uppercase tracking-widest">[ 08 / ARTISTIC ]</span>
            <h2 className="font-sans text-4xl md:text-5xl font-black tracking-tighter text-brand-charcoal mt-1">
              ACHIEVEMENTS
            </h2>
          </div>
          <p className="font-mono text-xs text-brand-gray uppercase tracking-wider">
            highlight
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievementsData.map((item, idx) => {
            const AchievementIcon = item.icon;
            return (
              <motion.div
                key={item.id}
                whileHover={{ y: -6, borderColor: "var(--color-brand-red)" }}
                className="border border-brand-border bg-brand-card p-6 flex flex-col justify-between relative group rounded-none min-h-[250px]"
              >
                <div>
                  {/* Top category metadata */}
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-mono text-[9px] text-brand-red uppercase tracking-widest font-bold">
                      {item.subLabel}
                    </span>
                    <div className="w-8 h-8 rounded-none border border-brand-border flex items-center justify-center text-brand-gray group-hover:text-brand-red transition-colors bg-brand-bg">
                      <AchievementIcon className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Big Counter / Score Text */}
                  <h3 className="font-sans text-4xl md:text-5xl font-black text-brand-charcoal tracking-tighter mb-2 group-hover:text-brand-red transition-colors">
                    {item.countText}
                  </h3>

                  {/* Title */}
                  <h4 className="font-sans text-sm font-bold text-brand-charcoal mb-3">
                    {item.title}
                  </h4>

                  {/* Description */}
                  <p className="text-xs text-brand-gray leading-relaxed font-sans">
                    {item.description}
                  </p>
                </div>

                {/* Aesthetic index number */}
                <div className="mt-6 border-t border-brand-border/30 pt-3 flex justify-end">
                  <span className="font-mono text-[9px] text-brand-border group-hover:text-brand-red/50 transition-colors">
                    [ RECORD_0{idx + 1} ]
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
