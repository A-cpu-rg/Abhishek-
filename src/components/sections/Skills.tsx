import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { skills } from "../../data/portfolio";

const categories = ["Languages", "Frontend", "Backend", "AI/ML", "Database", "DevOps"];

const categoryColors: Record<string, string> = {
  Languages: "#f97316",
  Frontend: "#06b6d4",
  Backend: "#10b981",
  "AI/ML": "#8b5cf6",
  Database: "#f59e0b",
  DevOps: "#ec4899",
};

const categoryIcons: Record<string, string> = {
  Languages: "⌨️",
  Frontend: "🎨",
  Backend: "⚙️",
  "AI/ML": "🧠",
  Database: "🗄️",
  DevOps: "🚀",
};

function SkillBar({ skill, isInView, delay }: { skill: typeof skills[0]; isInView: boolean; delay: number }) {
  const color = categoryColors[skill.category] || "#f97316";

  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-semibold text-gray-700">{skill.name}</span>
        <span className="text-xs font-bold" style={{ color }}>{skill.level}%</span>
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}99, ${color})` }}
        />
      </div>
    </div>
  );
}

function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const grouped = categories.map((cat) => ({
    cat,
    items: skills.filter((s) => s.category === cat),
  }));

  return (
    <section id="skills" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-violet-50/50 to-white" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-green-100 text-green-600 rounded-full text-sm font-semibold mb-4">
            Skills & Tech Stack
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900">
            30+ Skills,
            <span className="bg-gradient-to-r from-green-500 to-cyan-500 bg-clip-text text-transparent"> Built Across Stacks</span>
          </h2>
        </motion.div>

        {/* Category grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {grouped.map((group, gi) => {
            const color = categoryColors[group.cat];
            return (
              <motion.div
                key={group.cat}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + gi * 0.08 }}
                whileHover={{ y: -4 }}
                className="bg-white/80 backdrop-blur-sm border border-gray-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
                style={{ borderTop: `3px solid ${color}` }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                    style={{ backgroundColor: `${color}15` }}
                  >
                    {categoryIcons[group.cat]}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{group.cat}</h3>
                    <p className="text-xs text-gray-400">{group.items.length} skills</p>
                  </div>
                </div>

                {group.items.map((skill, si) => (
                  <SkillBar
                    key={skill.name}
                    skill={skill}
                    isInView={isInView}
                    delay={0.3 + gi * 0.05 + si * 0.07}
                  />
                ))}
              </motion.div>
            );
          })}
        </div>

        {/* Tech badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-400 text-sm font-medium mb-6 uppercase tracking-widest">Also comfortable with</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Redis", "Celery", "WebSockets", "JWT", "OAuth", "Tailwind", "Prisma",
              "Docker", "GitHub Actions", "Jupyter", "Scikit-learn", "Pandas", "NumPy",
              "Recall.ai", "Claude API", "OpenAI API", "Razorpay", "Stripe"
            ].map((tech) => (
              <motion.span
                key={tech}
                whileHover={{ scale: 1.1, y: -2 }}
                className="px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-xl text-sm font-medium shadow-sm hover:shadow-md transition-all cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
