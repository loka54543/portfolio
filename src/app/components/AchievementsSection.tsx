import { motion } from "motion/react";
import { GraduationCap, Award, TrendingUp, Calendar } from "lucide-react";

export function AchievementsSection() {
  const achievements = [
    {
      icon: GraduationCap,
      title: "Bachelor of Computer Science (Hons.)",
      subtitle: "Data Science",
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: Award,
      title: "Dean's List Recipient",
      subtitle: "Academic Excellence",
      color: "from-blue-500 to-purple-500",
    },
    {
      icon: TrendingUp,
      title: "CGPA: 3.20 / 4.00",
      subtitle: "Strong Academic Performance",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Calendar,
      title: "Expected Graduation",
      subtitle: "March 2026",
      color: "from-pink-500 to-cyan-500",
    },
  ];

  return (
    <section id="achievements" className="py-20 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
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
            Academic Achievements
          </h2>
          <p className="text-foreground/70 text-lg">
            Dedicated to excellence in education and research
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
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
                    className={`w-14 h-14 bg-gradient-to-br ${achievement.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-foreground">
                    {achievement.title}
                  </h3>
                  <p className="text-foreground/60">{achievement.subtitle}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
