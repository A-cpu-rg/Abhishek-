import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { achievements } from "../../data/portfolio";
import { User, Brain, Mail, MessageSquare, Target, Repeat } from "lucide-react";

function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white/60 to-orange-50/80" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 rounded-full text-sm font-semibold mb-4">
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Builder at Heart,
            <span className="bg-gradient-to-r from-orange-400 to-violet-600 bg-clip-text text-transparent"> Founder by Choice</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-20">
          {/* Left - Bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="bg-white/70 backdrop-blur-sm border border-orange-100 rounded-3xl p-8 shadow-xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-violet-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-orange-600 drop-shadow-sm flex items-center justify-center bg-white p-2 rounded-xl"><User size={32} /></span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Abhishek Meena</h3>
                  <p className="text-orange-500 font-semibold text-sm">He/Him · Bengaluru, India</p>
                </div>
              </div>

              <p className="text-gray-600 leading-relaxed mb-6">
                I'm a <strong className="text-gray-900">CSE undergrad at Newton School of Technology</strong> (Class of 2027), 
                specialising in AI/ML. I build things that matter — from AI agents to operating system simulations.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                My biggest bet right now is <strong className="text-orange-500">Navis AI</strong> — the strategic meta-layer for knowledge workers. 
                Think of it as the AI that watches your calendar, reads your emails, joins your meetings, and asks:
                <em className="text-gray-800"> "Why are you spending time this way?"</em>
              </p>
              <p className="text-gray-600 leading-relaxed">
                Previously interned at <strong>Acorns</strong> (fintech, US) building FastAPI backends, and at 
                <strong> Parnets Digital</strong> doing full-stack + React Native development.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {["AI/ML", "Full-Stack", "React Native", "Node.js", "Python", "FastAPI", "LLMs", "DevOps"].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-orange-50 border border-orange-200 text-orange-700 rounded-lg text-xs font-semibold">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right - Navis AI Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="bg-gradient-to-br from-orange-50 to-violet-50 border border-orange-200 rounded-3xl p-8 shadow-xl relative overflow-hidden">
              {/* Decorative blob */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-200/30 rounded-full blur-2xl" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-violet-200/30 rounded-full blur-2xl" />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-violet-600 rounded-xl flex items-center justify-center shadow-md">
                    <span className="text-white"><Brain size={24} /></span>
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-gray-900">Navis AI</h3>
                    <a href="https://n-avis.live" target="_blank" rel="noopener noreferrer" className="text-orange-500 text-sm font-medium hover:underline">
                      n-avis.live ↗
                    </a>
                  </div>
                </div>

                <p className="text-gray-700 font-medium italic mb-6 text-sm border-l-4 border-orange-400 pl-4">
                  "The AI that sits in every meeting, reads every email, and asks you the questions your executive coach would ask."
                </p>

                <div className="space-y-3">
                  {[
                    { icon: <Mail className="text-orange-500" size={20} />, label: "Gmail Intelligence", desc: "Reads, categorizes, drafts replies" },
                    { icon: <MessageSquare className="text-violet-500" size={20} />, label: "Slack Intelligence", desc: "Monitors channels, detects blockers" },
                    { icon: <Target className="text-cyan-500" size={20} />, label: "Live Meeting Copilot", desc: "Real-time overlay during calls" },
                    { icon: <Repeat className="text-emerald-500" size={20} />, label: "Reverse Prompting", desc: "Asks YOU the questions you should ask" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-3 p-3 bg-white/60 rounded-xl border border-white">
                      <span className="text-lg">{item.icon}</span>
                      <div>
                        <p className="text-sm font-semibold text-gray-800">{item.label}</p>
                        <p className="text-xs text-gray-500">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-orange-200 grid grid-cols-3 gap-4 text-center">
                  {[
                    { v: "₹1.5Cr", l: "Seed Ask" },
                    { v: "$21B", l: "Market by 2033" },
                    { v: "YC S26", l: "Target" },
                  ].map((s) => (
                    <div key={s.l}>
                      <p className="text-lg font-black text-orange-500">{s.v}</p>
                      <p className="text-xs text-gray-500">{s.l}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl font-black text-gray-900 text-center mb-8">Highlights & Achievements</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {achievements.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                whileHover={{ scale: 1.04, y: -4 }}
                className="bg-white/80 backdrop-blur-sm border border-gray-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
                style={{ borderLeft: `3px solid ${a.color}` }}
              >
                <div className="text-3xl mb-3">{a.icon}</div>
                <h4 className="font-bold text-gray-900 text-sm mb-2">{a.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{a.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
