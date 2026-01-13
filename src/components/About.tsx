import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-12">
            <h2 className="inline-block px-8 py-4 bg-[#6B9EFF] border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-4xl md:text-5xl">
              What is NYDC?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-[#F5F3E8] border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
            >
              <p className="text-lg leading-relaxed">
                NYDC 2026 is a <strong>national youth conference</strong> bringing together students from across disciplines to compete, collaborate, and develop leadership through real-world simulations, innovation challenges, and creative platforms.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-[#FFE34D] border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
            >
              <p className="text-lg leading-relaxed">
                From <strong>Model UN to Hackathons</strong>, from <strong>Moot Courts to Music Jams</strong> — NYDC is where passion meets purpose, and young minds shape the future of India.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 bg-white border-4 border-black p-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
          >
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-5xl mb-3">🌟</div>
                <h3 className="mb-2">Multi-Disciplinary</h3>
                <p className="text-sm">11+ competitions across domains</p>
              </div>
              <div>
                <div className="text-5xl mb-3">🏆</div>
                <h3 className="mb-2">National Level</h3>
                <p className="text-sm">Students from across India</p>
              </div>
              <div>
                <div className="text-5xl mb-3">🚀</div>
                <h3 className="mb-2">Real Impact</h3>
                <p className="text-sm">Skills that matter beyond the classroom</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
