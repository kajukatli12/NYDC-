import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

const competitions = [
  {
    emoji: "🕊️",
    title: "Model United Nations (MUN)",
    duration: "2 Days",
    description: "Simulate UN diplomacy and global policy-making",
    color: "bg-[#6B9EFF]"
  },
  {
    emoji: "💻",
    title: "Hackathon",
    duration: "24 Hours",
    description: "Build innovative tech solutions in a day",
    color: "bg-[#FFE34D]"
  },
  {
    emoji: "⚖️",
    title: "Moot Court",
    duration: "2 Days",
    description: "Legal debates and courtroom advocacy",
    color: "bg-[#FF6B9D]"
  },
  {
    emoji: "🎬",
    title: "Film Making",
    duration: "1 Day",
    description: "Create compelling visual stories",
    color: "bg-[#A0E8D1]"
  },
  {
    emoji: "📢",
    title: "Marketing Challenge",
    duration: "1 Day",
    description: "Strategic campaigns and brand innovation",
    color: "bg-[#FFB366]"
  },
  {
    emoji: "🚀",
    title: "Spark Tank (Startup Pitching)",
    duration: "1 Day",
    description: "Pitch your startup idea to investors",
    color: "bg-[#D1A0E8]"
  },
  {
    emoji: "📊",
    title: "Paper Trading",
    duration: "1 Day",
    description: "Master the stock market with virtual trading",
    color: "bg-[#6BFF9D]"
  },
  {
    emoji: "🎸",
    title: "Raag Jaam (Music Band)",
    duration: "1 Day",
    description: "Live music performance and collaboration",
    color: "bg-[#FFE34D]"
  },
  {
    emoji: "✍️",
    title: "Poetry",
    duration: "1 Day",
    description: "Express through powerful verses and spoken word",
    color: "bg-[#FF6B9D]"
  },
  {
    emoji: "🗣️",
    title: "Debate",
    duration: "2 Days",
    description: "Structured argumentation and persuasive speaking",
    color: "bg-[#6B9EFF]"
  },
  {
    emoji: "💃",
    title: "Navras (Classical Dance)",
    duration: "1 Day",
    description: "Showcase traditional Indian classical dance forms",
    color: "bg-[#A0E8D1]"
  }
];

export function Competitions() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="competitions" ref={ref} className="py-24 px-6 bg-[#F5F3E8]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="inline-block px-8 py-4 bg-black text-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-4xl md:text-5xl">
            Competitions at NYDC 2026
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {competitions.map((comp, index) => (
            <motion.div
              key={comp.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className={`${comp.color} border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-4px] hover:translate-y-[-4px] transition-all cursor-pointer`}
            >
              <div className="text-5xl mb-4">{comp.emoji}</div>
              <h3 className="mb-2 min-h-[3rem]">{comp.title}</h3>
              <div className="inline-block px-3 py-1 bg-black text-white border-2 border-black mb-3 text-sm">
                {comp.duration}
              </div>
              <p className="text-sm leading-relaxed">{comp.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <div className="inline-block px-8 py-4 bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            <p className="text-lg">
              <strong>11 competitions.</strong> One platform. Infinite opportunities.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
