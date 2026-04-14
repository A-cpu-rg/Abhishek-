import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { experience, education } from "../../data/portfolio";
import { Briefcase, GraduationCap } from "lucide-react";

function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-orange-50/60 to-white" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-violet-100 text-violet-600 rounded-full text-sm font-semibold mb-4">
            Experience & Education
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900">
            Where I've Been,
            <span className="bg-gradient-to-r from-violet-500 to-cyan-500 bg-clip-text text-transparent"> What I've Built</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Timeline */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold text-gray-800 mb-8 flex items-center gap-2">
              <span className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600"><Briefcase size={16} /></span>
              Work Experience
            </h3>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-300 via-violet-300 to-cyan-300" />

              <div className="space-y-8">
                {experience.map((exp, i) => (
                  <motion.div
                    key={exp.company}
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                    className="relative pl-16"
                  >
                    {/* Timeline dot */}
                    <div
                      className="absolute left-3 top-4 w-6 h-6 rounded-full border-2 border-white shadow-md flex items-center justify-center text-xs"
                      style={{ backgroundColor: exp.color }}
                    >
                      {exp.icon}
                    </div>

                    <motion.div
                      whileHover={{ scale: 1.01, x: 4 }}
                      className="bg-white/80 backdrop-blur-sm border border-gray-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
                      style={{ borderLeft: `3px solid ${exp.color}` }}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                        <div>
                          <h4 className="text-lg font-bold text-gray-900">{exp.role}</h4>
                          <p className="text-base font-semibold" style={{ color: exp.color }}>{exp.company}</p>
                        </div>
                        <div className="text-right">
                          <span className="inline-block px-3 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-medium">
                            {exp.type}
                          </span>
                          <p className="text-xs text-gray-500 mt-1">{exp.period}</p>
                          <p className="text-xs text-gray-400">{exp.duration}</p>
                        </div>
                      </div>

                      <p className="text-xs text-gray-500 mb-3 flex items-center gap-1">
                        📍 {exp.location}
                      </p>

                      <p className="text-sm text-gray-600 leading-relaxed mb-4">{exp.description}</p>

                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 rounded-lg text-xs font-medium border"
                            style={{ backgroundColor: `${exp.color}15`, borderColor: `${exp.color}40`, color: exp.color }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Education + Extra */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-gray-800 mb-8 flex items-center gap-2">
              <span className="w-8 h-8 bg-violet-100 rounded-lg flex items-center justify-center text-violet-600"><GraduationCap size={18} /></span>
              Education
            </h3>

            {education.map((edu, i) => (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
                whileHover={{ scale: 1.02 }}
                className="bg-white/80 backdrop-blur-sm border border-violet-100 rounded-2xl p-6 shadow-lg"
              >
                <div className="text-3xl mb-3">{edu.icon}</div>
                <h4 className="font-bold text-gray-900 text-sm mb-1">{edu.institution}</h4>
                <p className="text-violet-600 text-xs font-semibold mb-1">{edu.degree}</p>
                <p className="text-gray-400 text-xs mb-3">{edu.period}</p>
                {edu.grade && (
                  <span className="inline-block px-2.5 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-semibold mb-3">
                    Grade: {edu.grade}
                  </span>
                )}
                <div className="flex flex-wrap gap-1.5">
                  {edu.skills.map((s) => (
                    <span key={s} className="px-2 py-0.5 bg-violet-50 text-violet-600 border border-violet-200 rounded-md text-xs">
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* X / Twitter Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 shadow-xl text-white"
            >
              <div className="flex items-center gap-3 mb-4">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                <span className="font-bold">@Abhishek MeenaBa67565</span>
              </div>
              <p className="text-gray-300 text-xs leading-relaxed mb-4">
                "Just reapplied to YC Winter '26... Proof that resilience beats rejection."
              </p>
              <div className="flex gap-4 text-xs text-gray-400">
                <span><strong className="text-white">127</strong> posts</span>
                <span><strong className="text-white">83</strong> following</span>
                <span><strong className="text-white">16</strong> followers</span>
              </div>
              <a
                href="https://x.com/AbhishekBa67565"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-xs text-blue-400 hover:text-blue-300 underline"
              >
                Follow on X ↗
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
