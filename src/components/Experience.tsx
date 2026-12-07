import { motion } from "motion/react";
import { GraduationCap, ShieldAlert, ExternalLink } from "lucide-react";

interface TimelineItem {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  icon: any;
  bulletPoints: string[];
  logoUrl?: string;
  credentialId?: string;
  verificationUrl?: string;
}

const timelineData: TimelineItem[] = [
  {
    id: "milestone-1",
    year: "Dec 2025 – April 2026",
    title: "DeepCytes Cyberlabs UK",
    subtitle: "Red Teaming Analyst Intern",
    description: "During my internship at DeepCytes, I gained hands-on experience in identifying and analyzing security vulnerabilities in both web and mobile applications. I worked on real-world security assessments, applying industry-standard methodologies and tools to evaluate application security and recommend effective remediation strategies.",
    icon: GraduationCap,
    logoUrl: "https://i.ibb.co/KcDCcm0p/deepcytes-logo.jpg",
    credentialId: "F0003F",
    verificationUrl: "https://www.linkedin.com/posts/subinnnn_cybersecurity-ethicalhacking-websecurity-share-7460642342061080578-Kek9/?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFop9igBorULiaOe3BwsnXisrtYSvmFurr0",
    bulletPoints: [
      "Conducted Web Application Penetration Testing following OWASP methodologies.",
      "Performed Mobile Application Penetration Testing on Android applications.",
      "Prepared professional vulnerability reports with risk assessments and remediation recommendations.",
      "Collaborated with the security team to improve the overall security posture of target applications."
    ]
  },
  {
    id: "milestone-3",
    year: "Feb 2026 - Aug 2026",
    title: "Spinnaker Analytics",
    subtitle: "Cybersecurity Specialist",
    description: "I gained hands-on experience in Web Application and Mobile Application Penetration Testing. I worked on identifying security vulnerabilities, assessing application security, and recommending remediation strategies by following industry-standard security testing methodologies.",
    icon: ShieldAlert,
    logoUrl: "https://i.ibb.co/BH0mkxBR/logo-spinnaker.jpg",
    credentialId: "SA-OJT-2026",
    verificationUrl: "https://www.linkedin.com/posts/subinnnn_cybersecurity-internship-spinnakeranalytics-share-7491346849602113536-xST0/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFop9igBorULiaOe3BwsnXisrtYSvmFurr0",
    bulletPoints: [
      "Implemented and configured rule-based Web Application Firewall (WAF) policies to detect and mitigate common web application attacks.",
      "Designed a secure IoT firmware update mechanism incorporating secure boot, firmware integrity verification, digital signatures, and OTA update security.",
      "Strengthened the security of a Mobile Banking Application by improving authentication, session management, encryption practices, and secure API implementation.",
      "Developed the framework for a Secure Code Review Tool capable of identifying insecure coding patterns, exposed secrets, and common software vulnerabilities through static analysis.",
      "Contributed to a Cybersecurity Framework for Small Businesses, focusing on security best practices, risk reduction, and infrastructure hardening.",
      "Implementing a Secure Network Architecture for a Large Enterprise."
    ]
  }
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-24 px-6 md:px-12 bg-brand-bg border-b border-brand-border"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-brand-border pb-6 gap-4">
          <div>
            <span className="font-mono text-xs text-brand-red font-bold uppercase tracking-widest">[ 05 / TIMELINE ]</span>
            <h2 className="font-sans text-4xl md:text-5xl font-black tracking-tighter text-brand-charcoal mt-1">
              WORK EXPERIENCE
            </h2>
          </div>
          <p className="font-mono text-xs text-brand-gray uppercase tracking-wider">
            career progress
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l border-brand-border pl-6 sm:pl-10 ml-4 md:ml-8 flex flex-col gap-12">
          {timelineData.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative group"
              >
                {/* Connecting Circle/Node on Timeline line */}
                <div className="absolute -left-[35px] sm:-left-[51px] top-1.5 w-6 h-6 bg-brand-bg border border-brand-border rounded-none flex items-center justify-center transition-all group-hover:border-brand-red group-hover:bg-brand-charcoal z-10">
                  <div className="w-1.5 h-1.5 bg-brand-red rounded-none group-hover:scale-125 transition-transform" />
                </div>

                {/* Content Box */}
                <div className="border border-brand-border bg-brand-card p-6 relative group rounded-none">
                  {/* Subtle hover border animation */}
                  <div className="absolute top-0 left-0 w-[2px] h-0 bg-brand-red group-hover:h-full transition-all duration-300" />
                  
                  {/* Metadata Header */}
                  <div className="flex flex-wrap justify-between items-center mb-3 gap-2">
                    <span className="font-mono text-xs font-bold text-brand-red tracking-wider">
                      {item.year}
                    </span>
                    <span className="font-mono text-[9px] text-brand-gray uppercase border border-brand-border px-1.5 py-0.5 bg-brand-bg rounded-none">
                      Milestone 0{idx + 1}
                    </span>
                  </div>

                  {/* Company Header with Logo */}
                  <div className="flex items-center gap-3.5 mb-4">
                    {item.logoUrl ? (
                      <img
                        src={item.logoUrl}
                        alt={item.title}
                        className="w-11 h-11 object-contain border border-brand-border bg-white p-1 shrink-0 rounded-none shadow-sm"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-11 h-11 border border-brand-border bg-brand-bg flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-brand-gray" />
                      </div>
                    )}
                    <div>
                      <h3 className="font-sans text-lg md:text-xl font-bold text-brand-charcoal mb-0.5 group-hover:text-brand-red transition-colors">
                        {item.title}
                      </h3>
                      <h4 className="font-sans text-xs font-semibold text-brand-red tracking-wide">
                        {item.subtitle}
                      </h4>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-brand-gray leading-relaxed mb-4">
                    {item.description}
                  </p>

                  {/* Bullet points for deep insights */}
                  <ul className="flex flex-col gap-2 pl-4 border-l-2 border-brand-border">
                    {item.bulletPoints.map((pt, pIdx) => (
                      <li key={pIdx} className="text-xs text-brand-gray leading-relaxed flex items-start gap-1.5">
                        <span className="text-brand-red mt-1 shrink-0 font-bold">•</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Verified details footer */}
                  {item.verificationUrl && (
                    <div className="border-t border-brand-border pt-4 mt-5 flex justify-between items-center text-[10px] font-mono text-brand-gray">
                      {item.credentialId ? <span>ID: {item.credentialId}</span> : <span />}
                      <a
                        href={item.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-brand-red hover:underline cursor-pointer font-bold tracking-wider"
                      >
                        VERIFIED <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
