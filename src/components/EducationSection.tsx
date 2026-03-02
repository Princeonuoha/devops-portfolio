import { motion } from "framer-motion";
import { SectionHeader } from "./SkillsSection";
import { GraduationCap } from "lucide-react";

const education = [
  {
    year: "Expected Mar 2026",
    degree: "Bootcamp — DevOps & Cloud Computing",
    school: "IronHack",
    location: "Berlin, Germany",
  },
  {
    year: "Dec 2020",
    degree: "M.Sc. Process Safety & Environmental Engineering",
    school: "Otto-von-Guericke-Universität Magdeburg",
    location: "Magdeburg, Germany",
  },
  {
    year: "Jan 2016",
    degree: "B.Sc. Petroleum & Gas Engineering",
    school: "University of Lagos",
    location: "Lagos, Nigeria",
  },
];

const certifications = [
  "OCI 2025 Certified Generative AI Professional",
  "LFS458: Kubernetes Administration (Linux Foundation)",
  "OCI 2024 Certified Architect Associate",
  "OCI 2023 AI Certified Foundations Associate",
  "OCI 2023 Certified Multicloud Architect Associate",
  "Unix Essential Training (LinkedIn)",
];

const EducationSection = () => {
  return (
    <section className="py-24 px-4" id="education">
      <div className="max-w-5xl mx-auto">
        <SectionHeader label="education" title="Education" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-5 rounded-lg border border-border bg-card/50 group hover:border-primary/40 transition-all"
            >
              <GraduationCap className="text-primary mb-3" size={20} />
              <span className="font-mono text-xs text-muted-foreground">{edu.year}</span>
              <h3 className="text-sm font-bold text-foreground mt-1 leading-snug">{edu.degree}</h3>
              <p className="text-xs text-muted-foreground mt-1">{edu.school}</p>
              <p className="text-xs text-muted-foreground">{edu.location}</p>
            </motion.div>
          ))}
        </div>

        <SectionHeader label="certifications" title="Certifications" />
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-3"
        >
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card/30 hover:border-primary/30 transition-all text-sm"
            >
              <span className="text-primary font-mono text-xs">✓</span>
              <span className="text-foreground/80">{cert}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default EducationSection;
