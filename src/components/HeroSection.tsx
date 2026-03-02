import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Github, Linkedin, ExternalLink } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(hsl(var(--border))_1px,transparent_1px),linear-gradient(90deg,hsl(var(--border))_1px,transparent_1px)] bg-[size:60px_60px] opacity-30" />
      
      {/* Scan line effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent animate-scan-line" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="font-mono text-primary text-sm tracking-widest uppercase mb-4">
            <span className="text-muted-foreground">$</span> whoami
          </p>
          <h1 className="text-5xl md:text-7xl font-mono font-bold tracking-tight mb-2">
            <span className="text-gradient">Prince Onuoha</span>
          </h1>
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="h-px w-12 bg-primary/50" />
            <p className="font-mono text-lg md:text-xl text-muted-foreground">
              DevOps Engineer
            </p>
            <div className="h-px w-12 bg-primary/50" />
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-foreground/80 text-base md:text-lg max-w-2xl mx-auto mb-4 leading-relaxed"
        >
          I design and automate cloud infrastructure across AWS, Azure, GCP, and OCI, turning complex architectures into reliable, production-ready systems.
        </motion.p>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-mono text-primary text-sm mb-10 terminal-cursor"
        >
          I don't just deploy infrastructure — I engineer outcomes
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground"
        >
          <a href="mailto:prince200243@gmail.com" className="flex items-center gap-1.5 hover:text-primary transition-colors">
            <Mail size={14} /> prince200243@gmail.com
          </a>
          <a href="tel:+4915218494353" className="flex items-center gap-1.5 hover:text-primary transition-colors">
            <Phone size={14} /> +4915218494353
          </a>
          <span className="flex items-center gap-1.5">
            <MapPin size={14} /> Berlin, Germany
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex items-center justify-center gap-4 mt-6"
        >
          <a
            href="https://github.com/Princeonuoha"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-lg border border-border bg-card hover:border-primary hover:text-primary transition-all duration-300 border-glow"
          >
            <Github size={18} />
          </a>
          <a
            href="https://linkedin.com/in/princeonuoha"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-lg border border-border bg-card hover:border-primary hover:text-primary transition-all duration-300 border-glow"
          >
            <Linkedin size={18} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-5 h-8 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-1.5">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-1 rounded-full bg-primary"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
