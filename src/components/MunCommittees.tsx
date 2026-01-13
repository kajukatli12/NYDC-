import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const committees = [
  {
    name: "United Nations Security Council (UNSC)",
    badge: "Double Delegation",
    description: "Address global security threats and peacekeeping",
    color: "bg-[#6B9EFF]"
  },
  {
    name: "United Nations General Assembly (UNGA)",
    description: "Deliberate on pressing international issues",
    color: "bg-[#FFE34D]"
  },
  {
    name: "United Nations Environment Programme (UNEP)",
    description: "Tackle climate change and environmental crises",
    color: "bg-[#A0E8D1]"
  },
  {
    name: "United Nations Women (UNW)",
    description: "Advocate for gender equality and women's rights",
    color: "bg-[#FF6B9D]"
  },
  {
    name: "United Nations Human Rights Council (UNHRC)",
    description: "Protect and promote human rights worldwide",
    color: "bg-[#FFB366]"
  },
  {
    name: "Crisis Committee (CC)",
    description: "Real-time crisis simulation and rapid response",
    color: "bg-[#D1A0E8]"
  },
  {
    name: "Economic and Social Council (ECOSOC)",
    description: "Focus on sustainable development and economic policy",
    color: "bg-[#6BFF9D]"
  },
  {
    name: "All India Political Parties Meet (AIPPM)",
    description: "Simulate Indian political discourse and policy",
    color: "bg-[#FFE34D]"
  },
  {
    name: "United Nations Office on Drugs and Crime (UNODC)",
    description: "Combat drugs, crime, and terrorism globally",
    color: "bg-[#FF6B9D]"
  },
  {
    name: "Lok Sabha (Youth Parliament)",
    description: "Experience Indian parliamentary democracy firsthand",
    color: "bg-[#6B9EFF]"
  }
];

export function MunCommittees() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
      setTimeout(checkScroll, 300);
    }
  };

  return (
    <section ref={ref} className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="inline-block px-8 py-4 bg-[#FF6B9D] border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-4xl md:text-5xl">
            MUN Committees
          </h2>
          <p className="mt-8 text-lg max-w-3xl mx-auto">
            10 diverse committees covering global affairs, crisis management, and domestic policy
          </p>
        </motion.div>

        <div className="relative">
          {/* Scroll buttons */}
          {canScrollLeft && (
            <button
              onClick={() => scroll("left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-3 bg-black text-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all"
              aria-label="Scroll left"
            >
              <ChevronLeft size={24} />
            </button>
          )}
          {canScrollRight && (
            <button
              onClick={() => scroll("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-3 bg-black text-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all"
              aria-label="Scroll right"
            >
              <ChevronRight size={24} />
            </button>
          )}

          {/* Scrollable container */}
          <div
            ref={scrollRef}
            onScroll={checkScroll}
            className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {committees.map((committee, index) => (
              <motion.div
                key={committee.name}
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`${committee.color} border-4 border-black p-6 min-w-[320px] md:min-w-[380px] shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-4px] hover:translate-y-[-4px] transition-all snap-start flex-shrink-0`}
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="flex-1 min-h-[3rem]">{committee.name}</h3>
                  {committee.badge && (
                    <span className="ml-2 px-3 py-1 bg-black text-white border-2 border-black text-xs whitespace-nowrap">
                      {committee.badge}
                    </span>
                  )}
                </div>
                <p className="text-sm leading-relaxed">{committee.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-block px-8 py-4 bg-[#F5F3E8] border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            <p>
              🌍 From <strong>global diplomacy</strong> to <strong>Indian politics</strong> — experience it all
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
