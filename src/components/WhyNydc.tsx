import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

const reasons = [
  {
    emoji: "🧠",
    title: "Leadership & Critical Thinking",
    description: "Develop decision-making skills and strategic mindset",
    color: "bg-[#FFE34D]"
  },
  {
    emoji: "🌍",
    title: "National-Level Exposure",
    description: "Compete with the brightest minds from across India",
    color: "bg-[#6B9EFF]"
  },
  {
    emoji: "🏆",
    title: "Competitive & Merit-Based",
    description: "Recognition, certificates, and awards for excellence",
    color: "bg-[#FF6B9D]"
  },
  {
    emoji: "🤝",
    title: "Networking Across Domains",
    description: "Build connections with peers, mentors, and industry leaders",
    color: "bg-[#A0E8D1]"
  },
  {
    emoji: "🎓",
    title: "Skill Development Beyond Classrooms",
    description: "Hands-on learning through real-world challenges",
    color: "bg-[#FFB366]"
  }
];

export function WhyNydc() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 px-6 bg-[#F5F3E8]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="inline-block px-8 py-4 bg-[#A0E8D1] border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-4xl md:text-5xl">
            Why Participate in NYDC?
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`${reason.color} border-4 border-black p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-4px] hover:translate-y-[-4px] transition-all`}
            >
              <div className="text-6xl mb-4">{reason.emoji}</div>
              <h3 className="mb-3">{reason.title}</h3>
              <p className="text-sm leading-relaxed">{reason.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-black text-white border-4 border-black p-12 text-center shadow-[12px_12px_0px_0px_rgba(107,158,255,1)]"
        >
          <p className="text-2xl md:text-3xl mb-4">
            Don't just attend a conference.
          </p>
          <p className="text-2xl md:text-3xl">
            <strong>Shape your future.</strong>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
