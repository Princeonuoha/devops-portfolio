import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";

const ContactSection = () => {
  return (
    <section className="py-24 px-4 bg-card/30" id="contact">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="font-mono text-primary text-sm tracking-widest mb-2">
            <span className="text-muted-foreground">~/</span>contact
          </p>
          <h2 className="text-3xl md:text-4xl font-mono font-bold text-foreground mb-4">
            Let's Connect
          </h2>
          <div className="h-px w-20 bg-primary/50 mx-auto mb-8" />
          <p className="text-muted-foreground mb-10 max-w-lg mx-auto">
            Open to DevOps and Cloud Engineering roles in Berlin or remote. Let's build something reliable together.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <a
              href="mailto:prince200243@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-mono text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <Mail size={16} /> Get In Touch
            </a>
            <a
              href="tel:+4915218494353"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground font-mono text-sm hover:border-primary hover:text-primary transition-all"
            >
              <Phone size={16} /> +4915218494353
            </a>
          </div>

          <div className="flex items-center justify-center gap-6 text-muted-foreground">
            <a href="https://github.com/Princeonuoha" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com/in/princeonuoha" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              <Linkedin size={20} />
            </a>
          </div>

          <div className="mt-16 flex items-center justify-center gap-2 text-xs text-muted-foreground font-mono">
            <MapPin size={12} /> Berlin, Germany
            <span className="mx-2">•</span>
            English (Native) · German (B2)
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
