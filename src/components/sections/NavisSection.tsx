import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Hand, Eye, RefreshCcw } from "lucide-react";

const competitorData = [
  { name: "Otter.ai", funding: "$100M ARR", strength: "Transcription, 35M users", gap: "Passive only, no reverse prompting" },
  { name: "Cluely", funding: "$20.3M (a16z)", strength: "Live overlay concept", gap: "Ethics issues, no email/Slack/behavioral" },
  { name: "Fireflies.ai", funding: "$19M", strength: "500K+ orgs, integrations", gap: "No real-time intelligence" },
  { name: "Motion", funding: "$38M", strength: "Smart scheduling", gap: "No meeting or behavioral layer" },
  { name: "Navis AI ✓", funding: "Raising ₹1.5Cr", strength: "Full loop: Email+Slack+Calendar+Meeting+Reflection", gap: "👑 Category of one" },
];

const timelineData = [
  { month: "Month 3", milestone: "500 paying users · ₹10L MRR · macOS overlay shipped", color: "#f97316" },
  { month: "Month 6", milestone: "2,000 users · ₹40L MRR · 90-day behavioral data moat", color: "#8b5cf6" },
  { month: "Month 9", milestone: "5,000 users · ₹1Cr MRR · YC application · 3 enterprise contracts", color: "#06b6d4" },
  { month: "Month 12", milestone: "$1M ARR · Series A ready · SEA expansion", color: "#10b981" },
  { month: "Month 18", milestone: "$3M ARR · US expansion · Enterprise product standalone", color: "#f59e0b" },
];

function NavisSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="navis" className="relative py-24 overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-violet-50" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-orange-200/20 rounded-full blur-3xl" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-violet-600 rounded-2xl flex items-center justify-center shadow-xl text-white">
              <Brain size={32} />
            </div>
          </div>
          <span className="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 rounded-full text-sm font-semibold mb-4">
            My Startup
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Navis AI —{" "}
            <span className="bg-gradient-to-r from-orange-400 to-violet-600 bg-clip-text text-transparent">
              The Operating System for How You Work
            </span>
          </h2>
          <p className="text-gray-500 text-lg max-w-3xl mx-auto">
            Seed Round · March 2026 · Live at{" "}
            <a href="https://n-avis.live" target="_blank" rel="noopener noreferrer" className="text-orange-500 font-semibold hover:underline">
              n-avis.live
            </a>
          </p>
        </motion.div>

        {/* The 3 Layers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            {
              layer: "Layer 1 — The Hands",
              title: "Autonomous Execution",
              desc: "Runs 24/7 in the cloud. Gmail triage, Slack monitoring, smart scheduling, live activity feed. Never waits to be opened.",
              icon: <Hand size={32} />,
              color: "#f97316",
              bullets: ["Gmail: Reads, categorizes, drafts", "Slack: Detects blockers in 3-day threads", "Calendar: Smart scheduling with AI agenda"],
            },
            {
              layer: "Layer 2 — The Eyes",
              title: "Real-Time Meeting Intelligence",
              desc: "Navis joins every meeting via Recall.ai. A macOS overlay shows what to say, live calculations, and captures action items.",
              icon: <Eye size={32} />,
              color: "#8b5cf6",
              bullets: ["Pre-meeting brief: Who, what, questions", "Live copilot: 'They mentioned pricing 3x — ask budget'", "Post-meeting: Transcript + follow-up email"],
            },
            {
              layer: "Layer 3 — The Brain",
              title: "Reverse Prompting",
              desc: "Every AI waits for you to ask. Navis asks YOU the questions. The #1 differentiator — no competitor has this.",
              icon: <RefreshCcw size={32} />,
              color: "#06b6d4",
              bullets: ["'Meetings went 12→14hrs. Intentional?'", "'8hrs in reviews, goal is 3 deals — realign?'", "Sunday Weekly Digest every 8pm"],
            },
          ].map((item, i) => (
            <motion.div
              key={item.layer}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="bg-white/80 backdrop-blur-sm border border-gray-100 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all"
              style={{ borderTop: `4px solid ${item.color}` }}
            >
              <div className="mb-4 text-gray-700" style={{ color: item.color }}>{item.icon}</div>
              <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: item.color }}>
                {item.layer}
              </p>
              <h3 className="text-lg font-black text-gray-900 mb-3">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">{item.desc}</p>
              <ul className="space-y-2">
                {item.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs text-gray-500">
                    <span className="mt-0.5" style={{ color: item.color }}>✓</span>
                    {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Competitive Analysis */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-black text-gray-900 mb-6 text-center">Competitive Landscape</h3>
          <div className="overflow-x-auto rounded-2xl border border-orange-100 shadow-lg">
            <table className="w-full bg-white/80 backdrop-blur-sm">
              <thead>
                <tr className="border-b border-orange-100 bg-orange-50/50">
                  <th className="text-left p-4 text-sm font-bold text-gray-700">Competitor</th>
                  <th className="text-left p-4 text-sm font-bold text-gray-700">Funding</th>
                  <th className="text-left p-4 text-sm font-bold text-gray-700 hidden md:table-cell">Strength</th>
                  <th className="text-left p-4 text-sm font-bold text-gray-700">Gap / Status</th>
                </tr>
              </thead>
              <tbody>
                {competitorData.map((row, i) => (
                  <motion.tr
                    key={row.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className={`border-b border-gray-50 transition-colors ${
                      row.name.includes("Navis")
                        ? "bg-gradient-to-r from-orange-50 to-violet-50 border-b-2 border-orange-200"
                        : "hover:bg-gray-50/50"
                    }`}
                  >
                    <td className="p-4">
                      <span className={`font-bold text-sm ${row.name.includes("Navis") ? "text-orange-600" : "text-gray-800"}`}>
                        {row.name}
                      </span>
                    </td>
                    <td className="p-4 text-xs text-gray-600 font-medium">{row.funding}</td>
                    <td className="p-4 text-xs text-gray-500 hidden md:table-cell max-w-[200px]">{row.strength}</td>
                    <td className="p-4">
                      <span className={`text-xs leading-relaxed ${row.name.includes("Navis") ? "text-violet-600 font-semibold" : "text-gray-500"}`}>
                        {row.gap}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* 18-Month Roadmap */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h3 className="text-2xl font-black text-gray-900 mb-8 text-center">18-Month Milestone Roadmap</h3>
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-300 to-yellow-300" />
            <div className="space-y-6">
              {timelineData.map((item, i) => (
                <motion.div
                  key={item.month}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + i * 0.1 }}
                  className={`md:flex ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} items-center gap-6`}
                >
                  <div className={`md:w-1/2 ${i % 2 === 0 ? "md:text-right md:pr-8" : "md:pl-8"}`}>
                    <div
                      className="inline-block bg-white/80 border border-gray-100 rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all"
                      style={{ borderLeft: `3px solid ${item.color}` }}
                    >
                      <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: item.color }}>
                        {item.month}
                      </p>
                      <p className="text-sm text-gray-700 font-medium">{item.milestone}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex w-4 h-4 rounded-full border-2 border-white shadow-md z-10 absolute left-1/2 -translate-x-1/2" style={{ backgroundColor: item.color }} />
                  <div className="md:w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default NavisSection;
