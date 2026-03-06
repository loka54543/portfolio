import { motion } from "motion/react";
import { Briefcase } from "lucide-react";

export function ExperienceSection() {
  const experiences = [
    {
      title: "Web Developer Intern",
      company: "INTERTEK",
      period: "2024 - 2025",
      description:
        "Developed responsive web applications using modern frameworks and technologies. Collaborated with cross-functional teams to implement user-centric design solutions. Enhanced application performance through code optimization and debugging.",
    },
    {
      title: "Corporate Insight Analyst Intern",
      company: "iWISERS",
      period: "2023 - 2024",
      description:
        "Analyzed complex corporate datasets to extract actionable business insights. Created data visualization dashboards for stakeholder reporting. Developed automated data processing pipelines using Python and SQL.",
    },
    {
      title: "Sales Supervisor / Data Collector",
      company: "Lelas",
      period: "2022 - 2023",
      description:
        "Supervised sales operations and team performance metrics. Implemented data collection systems for business intelligence. Analyzed sales trends and customer behavior patterns to optimize strategies.",
    },
  ];

  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
            Professional Experience
          </h2>
          <p className="text-foreground/70 text-lg">
            Building expertise through diverse roles
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Timeline */}
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-teal-500" />

            <div className="space-y-12">
              {experiences.map((experience, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative pl-20"
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-0 top-0 w-16 h-16 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/50">
                      <Briefcase className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className="group">
                    <div className="bg-muted/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/20">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                        <div>
                          <h3 className="text-xl font-semibold text-foreground mb-1">
                            {experience.title}
                          </h3>
                          <p className="text-cyan-500">{experience.company}</p>
                        </div>
                        <span className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/30 rounded-full text-cyan-500 text-sm">
                          {experience.period}
                        </span>
                      </div>
                      <p className="text-foreground/70">
                        {experience.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}