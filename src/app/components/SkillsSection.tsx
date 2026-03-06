import { motion } from "motion/react";
import { Code2, Database, Smartphone, Brain, Settings, Wrench } from "lucide-react";

export function SkillsSection() {
  const skillCategories = [
    {
      icon: Code2,
      title: "Programming Languages",
      skills: ["Python", "JavaScript", "Java", "SQL"],
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: Smartphone,
      title: "Frontend",
      skills: ["HTML5", "CSS3", "Bootstrap", "React", "Flutter", "Responsive Web Design"],
      color: "from-blue-500 to-purple-500",
    },
    {
      icon: Database,
      title: "Backend",
      skills: ["Django", "Flask", "PHP", "REST APIs"],
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Brain,
      title: "AI & Data Science",
      skills: ["Machine Learning", "Scikit-learn", "Pandas", "Matplotlib", "Data Visualization", "Model Evaluation", "Feature Engineering"],
      color: "from-pink-500 to-cyan-500",
    },
    {
      icon: Settings,
      title: "Databases",
      skills: ["MySQL", "SQLite"],
      color: "from-teal-500 to-cyan-500",
    },
    {
      icon: Wrench,
      title: "Tools",
      skills: ["GitHub", "Tableau", "VS Code", "Figma"],
      color: "from-cyan-500 to-blue-500",
    },
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />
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
            Technical Skills
          </h2>
          <p className="text-foreground/70 text-lg">
            Proficient in modern technologies and frameworks
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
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
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-4 text-foreground">
                    {category.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-2 py-1 bg-background/50 text-foreground/80 rounded-md text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}