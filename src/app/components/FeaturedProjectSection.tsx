import { motion } from "motion/react";
import { ExternalLink, Github, Brain, Zap } from "lucide-react";
import { useEffect, useState } from "react";

export function FeaturedProjectSection() {
  // ✅ UPDATED to match your real screenshot filenames (no spaces)
  const screens = [
    { src: "/projects/smart-health/home.png", label: "Home" },
    { src: "/projects/smart-health/image-detection.png", label: "Image Detection" },
    { src: "/projects/smart-health/barcode-detection.png", label: "Barcode Detection" },
    { src: "/projects/smart-health/manual.png", label: "Manual Entry" },
    { src: "/projects/smart-health/ai-assistant.png", label: "AI Assistant" },
  ];

  const [active, setActive] = useState(0);

  // Auto-rotate screenshots every 3 seconds
  useEffect(() => {
    const t = setInterval(() => {
      setActive((prev) => (prev + 1) % screens.length);
    }, 3000);
    return () => clearInterval(t);
  }, [screens.length]);

  return (
    <section id="project" className="py-20 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-teal-500/20 to-cyan-500/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-full text-cyan-500">
              Final Year Project
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-foreground to-cyan-500 bg-clip-text text-transparent">
            Smart Health AI Mobile Application
          </h2>
          <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
            An intelligent food detection system powered by advanced AI
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative mx-auto max-w-sm">
              {/* Phone Frame */}
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-[3rem] p-3 shadow-2xl border-8 border-gray-900">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-gray-900 rounded-b-3xl z-10" />

                {/* Screen Content */}
                <div className="relative bg-black rounded-[2.5rem] overflow-hidden aspect-[9/19]">
                  {/* Screenshot */}
                  <motion.img
                    key={screens[active].src}
                    src={screens[active].src}
                    alt={screens[active].label}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.45 }}
                    className="absolute inset-0 w-full h-full object-cover"
                    draggable={false}
                  />

                  {/* Gradient overlay for premium feel */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10 pointer-events-none" />

                  {/* Bottom label + dots */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3">
                    <span className="px-3 py-1 rounded-full text-xs bg-white/10 border border-white/15 text-white/90 backdrop-blur">
                      {screens[active].label}
                    </span>

                    <div className="flex gap-2">
                      {screens.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setActive(i)}
                          className={`h-2.5 w-2.5 rounded-full transition-all ${
                            i === active
                              ? "bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.6)]"
                              : "bg-white/30 hover:bg-white/50"
                          }`}
                          aria-label={`Show ${screens[i].label}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 w-20 h-20 bg-cyan-500/20 rounded-full blur-xl"
              />
              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-4 w-24 h-24 bg-blue-500/20 rounded-full blur-xl"
              />
            </div>

            <p className="text-center text-sm text-foreground/60 mt-4">
              App Flow: Home → Image Detection → Barcode → Manual → AI Assistant
            </p>
          </motion.div>

          {/* Right Side - Project Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Feature Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/30 rounded-full text-cyan-500 text-sm flex items-center gap-1">
                <Brain className="w-4 h-4" />
                AI-Powered
              </span>
              <span className="px-3 py-1 bg-blue-500/20 border border-blue-500/30 rounded-full text-blue-500 text-sm flex items-center gap-1">
                <Zap className="w-4 h-4" />
                Machine Learning
              </span>
              <span className="px-3 py-1 bg-teal-500/20 border border-teal-500/30 rounded-full text-teal-500 text-sm">
                Mobile Application
              </span>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground">Key Features</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-cyan-500" />
                  </div>
                  <span className="text-foreground/80">
                    AI-powered food detection system using YOLO-based image recognition
                  </span>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-cyan-500" />
                  </div>
                  <span className="text-foreground/80">
                    Supports barcode scanning and manual entry as fallback options
                  </span>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-cyan-500" />
                  </div>
                  <span className="text-foreground/80">
                    Calorie estimation and nutrition tracking for health monitoring
                  </span>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-cyan-500" />
                  </div>
                  <span className="text-foreground/80">
                    Flutter mobile frontend with an elegant user interface
                  </span>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-cyan-500" />
                  </div>
                  <span className="text-foreground/80">
                    Django backend with REST API integration for seamless data flow
                  </span>
                </li>
              </ul>

              <div className="pt-4">
                <h4 className="text-sm font-semibold text-foreground/60 mb-2">
                  Technologies Used:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {["Flutter", "Python", "Django", "YOLO", "REST APIs", "SQLite"].map(
                    (tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-muted/50 text-foreground/70 rounded-md text-sm border border-border/50"
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
           
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}