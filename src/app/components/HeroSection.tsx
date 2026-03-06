import { motion } from "motion/react";
import { Download, Eye, Mail } from "lucide-react";
import { ParticlesBackground } from "./ParticlesBackground";

export function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Particles Background */}
      <ParticlesBackground />

      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 -right-1/4 w-96 h-96 bg-gradient-to-br from-cyan-500/30 to-blue-500/30 rounded-full blur-3xl"
        />

        <motion.div
          animate={{ scale: [1, 1.3, 1], rotate: [0, -90, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-1/4 -left-1/4 w-96 h-96 bg-gradient-to-tr from-teal-500/30 to-cyan-500/30 rounded-full blur-3xl"
        />
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-20 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <p className="text-cyan-500 text-lg">Hello, I'm</p>

          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-foreground via-cyan-500 to-blue-500 bg-clip-text text-transparent">
            Malak Mohamed Ali
          </h1>

          <h2 className="text-2xl md:text-3xl text-foreground/80">
            AI Engineer | Full-Stack Developer | Data Science Undergraduate
          </h2>

          <p className="text-lg text-foreground/70 leading-relaxed max-w-2xl mx-auto">
            Frontend-focused Computer Science undergraduate specializing in
            Data Science and AI-powered systems. Experienced in building
            intelligent mobile and web applications with strong backend
            integration using Django and REST APIs.
          </p>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4 mt-8"
        >
          <button
            onClick={() => scrollToSection("project")}
            className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 flex items-center gap-2 group"
          >
            <Eye className="w-5 h-5 group-hover:scale-110 transition-transform" />
            View My Work
          </button>

          <button
            onClick={() => scrollToSection("contact")}
            className="px-6 py-3 bg-muted/50 backdrop-blur-sm text-foreground rounded-lg hover:bg-muted transition-all duration-300 flex items-center gap-2 group border border-border/50"
          >
            <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
            Contact Me
          </button>

          <a
            href="/Malak_Mohamed_Ali_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-muted/50 backdrop-blur-sm text-foreground rounded-lg hover:bg-muted transition-all duration-300 flex items-center gap-2 group border border-border/50"
          >
            <Download className="w-5 h-5 group-hover:scale-110 transition-transform" />
            Download CV
          </a>
        </motion.div>
      </div>
    </section>
  );
}