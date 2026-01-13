import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

export function Hero() {
  const scrollToCompetitions = () => {
    document.getElementById("competitions")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#F5F3E8]">
      {/* Background geometric shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute top-20 left-10 w-32 h-32 bg-[#FFE34D] border-4 border-black"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute top-40 right-20 w-24 h-24 bg-[#6B9EFF] border-4 border-black rounded-full"
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />
        <motion.div 
          className="absolute bottom-32 left-1/4 w-20 h-20 bg-[#FF6B9D] border-4 border-black"
          animate={{ rotate: [0, 180, 360] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block mb-6 px-6 py-2 bg-black text-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <span className="tracking-wider">MARCH 2026</span>
          </div>

          <h1 className="mb-6 leading-tight">
            <span className="block text-5xl md:text-7xl lg:text-8xl tracking-tight">
              National Youth
            </span>
            <span className="block text-5xl md:text-7xl lg:text-8xl tracking-tight mt-2">
              Development
            </span>
            <span className="block text-5xl md:text-7xl lg:text-8xl tracking-tight mt-2">
              Conference
            </span>
          </h1>

          <div className="mb-8 text-xl md:text-2xl max-w-3xl mx-auto">
            <p className="bg-white border-4 border-black px-6 py-4 inline-block shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              Where youth ideas shape leadership, innovation, and culture.
            </p>
          </div>

          {/* Highlight chips */}
          <div className="flex flex-wrap justify-center gap-4 mb-12 max-w-4xl mx-auto">
            {[
              { emoji: "🏛️", label: "Diplomacy" },
              { emoji: "💻", label: "Technology" },
              { emoji: "⚖️", label: "Law" },
              { emoji: "🎭", label: "Arts" },
              { emoji: "📈", label: "Business" },
              { emoji: "🎨", label: "Culture" }
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * index, duration: 0.3 }}
                className="px-5 py-3 bg-white border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
              >
                <span className="mr-2">{item.emoji}</span>
                <span>{item.label}</span>
              </motion.div>
            ))}
          </div>

          <motion.button
            onClick={scrollToCompetitions}
            className="px-10 py-5 text-xl bg-[#FFE34D] border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-4px] hover:translate-y-[-4px] transition-all active:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-[4px] active:translate-y-[4px]"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Explore Competitions
          </motion.button>
        </motion.div>

        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown size={32} className="text-black" />
        </motion.div>
      </div>
    </section>
  );
}
