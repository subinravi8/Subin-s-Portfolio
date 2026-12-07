import { motion } from "motion/react";
import { Award, Lock, ExternalLink, CheckSquare } from "lucide-react";

interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  skillsCovered: string[];
  logoText: string;
  logoUrl?: string;
  bgColor: string;
  textColor: string;
  url?: string;
  status?: string;
}

const certificationsList: Certification[] = [
  {
    id: "thm-jr-penetration-tester",
    title: "Jr Penetration Tester",
    issuer: "TryHackMe Certified",
    date: "Certified",
    credentialId: "6ac09c427d4d5bff7c4b66a6",
    skillsCovered: [
      "Web Security",
      "Network Pentest",
      "Active Directory"
    ],
    logoText: "THM",
    logoUrl: "https://assets.tryhackme.com/img/favicon.png",
    bgColor: "bg-red-50 border-red-200",
    textColor: "text-brand-red",
    url: "https://assets.tryhackme.com/certification-certificate/6ac09c427d4d5bff7c4b66a6.pdf"
  }
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative py-24 px-6 md:px-12 bg-brand-bg border-b border-brand-border"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-brand-border pb-6 gap-4">
          <div>
            <span className="font-mono text-xs text-brand-red font-bold uppercase tracking-widest">[ 06 / VERIFICATIONS ]</span>
            <h2 className="font-sans text-4xl md:text-5xl font-black tracking-tighter text-brand-charcoal mt-1">
              CERTIFICATIONS
            </h2>
          </div>
          <p className="font-mono text-xs text-brand-gray uppercase tracking-wider">
            Verified professional cybersecurity credentials
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificationsList.map((cert, idx) => (
            <motion.div
              key={cert.id}
              whileHover={{ y: -6, borderColor: "var(--color-brand-red)" }}
              className="border border-brand-border bg-brand-card p-6 flex flex-col justify-between relative group rounded-none"
            >
              {/* Corner mini lock icon */}
              <div className="absolute top-4 right-4 text-brand-border group-hover:text-brand-red transition-colors">
                <Lock className="w-3.5 h-3.5" />
              </div>

              <div>
                {/* Logo & Issuer container */}
                <div className="flex items-center gap-3 mb-6">
                  {cert.logoUrl ? (
                    <img
                      src={cert.logoUrl}
                      alt={cert.issuer}
                      className="w-10 h-10 object-contain border border-brand-border bg-white p-0.5 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className={`w-10 h-10 flex items-center justify-center font-bold text-xs uppercase ${cert.bgColor} border font-sans shrink-0`}>
                      {cert.logoText}
                    </div>
                  )}
                  <div>
                    <span className="font-sans text-base sm:text-lg font-black text-brand-red tracking-tight block">
                      {cert.issuer}
                    </span>
                  </div>
                </div>

                {/* Certificate Title */}
                <h3 className="font-sans text-base font-bold text-brand-charcoal tracking-tight mb-4 group-hover:text-brand-red transition-colors leading-snug">
                  {cert.title}
                </h3>

                {/* Core Competencies Title */}
                <span className="font-mono text-[9px] text-brand-gray uppercase tracking-wider block mb-2">
                  // Competencies Covered:
                </span>
                <div className="flex flex-col gap-1.5 mb-6">
                  {cert.skillsCovered.map((skill, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-1.5 text-xs text-brand-gray">
                      <CheckSquare className="w-3.5 h-3.5 text-brand-red/70 shrink-0" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified details footer */}
              {cert.credentialId ? (
                <div className="border-t border-brand-border pt-4 mt-auto flex justify-between items-center text-[10px] font-mono text-brand-gray">
                  <span>ID: {cert.credentialId}</span>
                  {cert.url ? (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-0.5 text-brand-red hover:underline cursor-pointer font-bold"
                    >
                      VERIFIED <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="flex items-center gap-0.5 text-brand-red">
                      VERIFIED <ExternalLink className="w-3 h-3" />
                    </span>
                  )}
                </div>
              ) : (
                <div className="border-t border-brand-border pt-4 mt-auto flex justify-between items-center text-[10px] font-mono text-brand-gray">
                  <span className="text-amber-600 font-bold uppercase tracking-wider">{cert.status || "IN PROGRESS"}</span>
                  <span className="flex items-center gap-1 text-amber-600 font-bold">
                    PREPARING <Award className="w-3.5 h-3.5 animate-pulse" />
                  </span>
                </div>
              )}
            </motion.div>
          ))}

          {/* FUTURE CERTIFICATION PLACEHOLDER (TCM Security PJPT) */}
          <div className="border-2 border-dashed border-brand-border bg-transparent p-6 flex flex-col justify-center items-center text-center min-h-[300px] relative select-none">
            <div className="w-12 h-12 rounded-none border border-dashed border-brand-border flex items-center justify-center mb-4 text-brand-gray/50">
              <Award className="w-6 h-6" />
            </div>
            <span className="font-mono text-[10px] text-brand-red font-bold uppercase tracking-wider block mb-1">
              Active Prep
            </span>
            <h3 className="font-sans text-xl md:text-2xl font-black text-brand-charcoal tracking-tight max-w-[300px] mb-1 text-center">
              Prep for TCM Security PJPT
            </h3>
            <p className="font-mono text-xs text-brand-gray tracking-wide mt-1">
              Practical Junior Penetration Tester
            </p>
            {/* Tiny border elements */}
            <div className="absolute top-2 left-2 font-mono text-[8px] text-brand-gray/40">[ IN PROGRESS ]</div>
          </div>
        </div>
      </div>
    </section>
  );
}
