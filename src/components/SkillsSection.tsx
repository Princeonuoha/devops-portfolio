import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Cloud & Infrastructure",
    skills: ["AWS", "Azure", "GCP", "Oracle Cloud (OCI)", "Terraform", "Infrastructure as Code"],
  },
  {
    title: "Containers & Orchestration",
    skills: ["Kubernetes", "Docker", "Container Orchestration", "Microservices"],
  },
  {
    title: "CI/CD & Automation",
    skills: ["GitHub Actions", "GitLab CI", "Continuous Integration", "Continuous Deployment"],
  },
  {
    title: "Languages & Tools",
    skills: ["Python", "SQL", "Linux", "Bash"],
  },
  {
    title: "Security & Optimization",
    skills: ["Cloud Security", "Network Security"],
  },
  {
    title: "Soft Skills",
    skills: ["Analytical Thinking", "Teamwork", "Client Advisory", "Technical Consulting"],
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const SkillsSection = () => {
  return (
    <section className="py-24 px-4" id="skills">
      <div className="max-w-5xl mx-auto">
        <SectionHeader label="skills" title="Tech Stack" />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((cat) => (
            <motion.div
              key={cat.title}
              variants={item}
              className="p-5 rounded-lg border border-border bg-card/50 hover:border-primary/40 transition-all duration-300"
            >
              <h3 className="font-mono text-primary text-xs tracking-wider uppercase mb-3">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground font-mono"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export const SectionHeader = ({ label, title }: { label: string; title: string }) => (
  <div className="mb-12">
    <p className="font-mono text-primary text-sm tracking-widest mb-2">
      <span className="text-muted-foreground">~/</span>{label}
    </p>
    <h2 className="text-3xl md:text-4xl font-mono font-bold text-foreground">{title}</h2>
    <div className="h-px w-20 bg-primary/50 mt-4" />
  </div>
);

export default SkillsSection;
