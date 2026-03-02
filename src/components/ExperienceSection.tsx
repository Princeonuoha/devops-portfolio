import { motion } from "framer-motion";
import { SectionHeader } from "./SkillsSection";

const experiences = [
  {
    period: "Mar 2024 — Jan 2026",
    title: "Account Cloud Engineer",
    company: "Oracle",
    location: "Berlin (Remote)",
    bullets: [
      "Delivered compelling cloud architecture presentations and live demonstrations to enterprise prospects.",
      "Translated customer requirements into production-ready Oracle Cloud solutions.",
      "Built and maintained long-term client relationships as a trusted cloud advisor.",
      "Developed Terraform-based IaC to automate Oracle Cloud Infrastructure (OCI) provisioning.",
    ],
  },
  {
    period: "Sep 2021 — Mar 2024",
    title: "Technical Consultant",
    company: "Oracle",
    location: "Berlin, Düsseldorf & Stuttgart",
    bullets: [
      "Managed and administered the Oracle Analytics Server environment.",
      "Executed analytic workloads on Oracle Analytics Cloud at scale.",
      "Administered Oracle Database 19c and Oracle Cloud Autonomous Database.",
      "Trained end-users on new systems, fostering smooth technology adoption.",
    ],
  },
  {
    period: "Jan 2020 — Apr 2020",
    title: "Research Assistant",
    company: "BAM (Bundesanstalt für Materialforschung)",
    location: "Berlin",
    bullets: [
      "Contributed to R&D within the Explosion Protection Division.",
      "Analyzed and interpreted data critical for scientific publications.",
      "Compiled and presented weekly performance reports.",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section className="py-24 px-4 bg-card/30" id="experience">
      <div className="max-w-5xl mx-auto">
        <SectionHeader label="experience" title="Work History" />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative pl-8 md:pl-20"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-8 top-1 w-2 h-2 rounded-full bg-primary -translate-x-[3.5px]" />

                <span className="font-mono text-xs text-muted-foreground tracking-wider">
                  {exp.period}
                </span>
                <h3 className="text-xl font-bold text-foreground mt-1">
                  {exp.title}
                </h3>
                <p className="font-mono text-primary text-sm">
                  {exp.company} <span className="text-muted-foreground">• {exp.location}</span>
                </p>

                <ul className="mt-3 space-y-2">
                  {exp.bullets.map((b, j) => (
                    <li key={j} className="flex gap-2 text-sm text-foreground/75 leading-relaxed">
                      <span className="text-primary mt-1 shrink-0">▹</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
