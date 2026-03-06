import { motion } from "motion/react";
import { Database, Cloud, Music, BarChart3 } from "lucide-react";

export function ProjectGallerySection() {
  const projects = [
    {
      title: "University Entrance Tracking System",
      description:
        "Full-stack Django web application with secure authentication, admin dashboard, and responsive frontend interface",
      technologies: ["Django", "Python", "HTML", "CSS", "JavaScript", "MySQL"],
      icon: Database,
      color: "from-blue-500 to-purple-500",
    },
    {
      title: "Online Shopper Prediction",
      description:
        "Data mining project with model comparison, classification algorithms, and performance visualization",
      technologies: [
        "Python",
        "Scikit-learn",
        "Pandas",
        "Matplotlib",
        "Machine Learning",
      ],
      icon: BarChart3,
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Weather Forecast Web Application",
      description:
        "Dynamic weather app with external API integration, city search, and temperature visualization charts",
      technologies: ["JavaScript", "HTML", "CSS", "API Integration"],
      icon: Cloud,
      color: "from-cyan-500 to-blue-500",
    },
    {
      title: "Java Piano Application",
      description:
        "Interactive keyboard-based piano with MIDI audio playback and event-driven programming architecture",
      technologies: ["Java", "OOP", "Event Handling"],
      icon: Music,
      color: "from-pink-500 to-cyan-500",
    },
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
            Additional Projects
          </h2>
          <p className="text-foreground/70 text-lg">
            Diverse portfolio showcasing full-stack development and data science
            expertise
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group"
              >
                <div className="h-full bg-muted/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/20">
                  {/* Icon */}
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${project.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Project Title */}
                  <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-cyan-500 transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-foreground/70 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 bg-background/50 text-foreground/70 rounded-md text-xs border border-border/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* ✅ REMOVED: View Details on hover */}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}