import React from "react";
import { motion } from "motion/react";
import { TrendingUp } from "lucide-react";
import { CV_DATA } from "../data";

const CATEGORY_EXPERTISE: Record<string, number> = {
  "Programming Languages": 95,
  "Web Development": 98,
  "Database & Backend Systems": 90,
  "Tools & Architectures": 85,
  "AI & Modern Pipelines": 88,
  "Professional & Management": 92
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6 bg-[#181818] border-t border-zinc-900 no-print">
      <div className="max-w-6xl mx-auto">
        
        {/* Row Title mimicking Netflix row title */}
        <div className="border-b border-zinc-800 pb-4 mb-12 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <TrendingUp className="text-red-650" size={20} />
            <div>
              <span className="text-red-500 font-mono text-[10px] font-bold uppercase tracking-widest block">
                AUDIENCE DEMAND
              </span>
              <h2 className="text-xl sm:text-2xl font-sans font-black tracking-tight text-white uppercase">
                Top 6 Technologies Umar Commands Today
              </h2>
            </div>
          </div>
          <span className="text-xs text-zinc-500 font-mono hidden sm:inline">Updated hourly • Mapped to professional indices</span>
        </div>
 
        {/* Netflix Top 10 Styled horizontal list/scroll or grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CV_DATA.skills.slice(0, 6).map((item, idx) => {
            const rank = idx + 1;
            const percentage = CATEGORY_EXPERTISE[item.category] || 85;
            return (
              <motion.div
                key={item.category}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="flex items-start bg-zinc-900 border border-zinc-800 hover:border-zinc-700 p-5 pb-6 rounded-md relative overflow-hidden group select-none shadow-lg min-h-[200px]"
              >
                {/* Huge Netflix styled Outline Rank Number */}
                <span
                  className="absolute bottom-[-15px] right-2 font-black text-[95px] md:text-[110px] leading-none text-zinc-950 font-sans tracking-tighter select-none pointer-events-none group-hover:text-red-950/20 transition-colors duration-500"
                  style={{
                    WebkitTextStroke: "1px rgba(255, 255, 255, 0.08)",
                  }}
                >
                  {rank}
                </span>
 
                <div className="relative z-10 flex flex-col justify-between h-full w-full">
                  <div className="space-y-4">
                    {/* Category Title */}
                    <div className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 bg-red-650 rounded-full" />
                      <h3 className="font-sans font-bold text-white text-xs tracking-wider uppercase">
                        {item.category}
                      </h3>
                    </div>
 
                    {/* Chips lists */}
                    <div className="flex flex-wrap gap-1.5">
                      {item.skills.map((skill, sIdx) => (
                        <span
                           key={sIdx}
                           className="px-2 py-1 bg-zinc-950 text-zinc-400 text-[10px] font-mono rounded hover:bg-red-650 hover:text-white transition-colors duration-250 border border-zinc-850"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Netflix-style Continue Watching progress metadata inside the content */}
                  <div className="mt-6 pt-3 border-t border-zinc-800/60 flex items-center justify-between text-[10px] text-zinc-500 font-mono">
                    <span className="text-zinc-500">Continue watching</span>
                    <span className="text-red-500 font-semibold">{percentage}% complete</span>
                  </div>
                </div>

                {/* Netflix-style progress watch bar at the absolute bottom coordinates */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-zinc-800 pointer-events-none">
                  <div
                    className="h-full bg-red-650 transition-all duration-1000"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Cohesive Stats strip */}
        <div className="mt-12 p-6 bg-zinc-900 border border-zinc-850 rounded-md grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="py-2 border-r border-zinc-800">
            <span className="text-xl font-bold font-mono text-white block">98% Match</span>
            <span className="text-[9px] uppercase font-semibold text-zinc-500 font-mono tracking-wider">E-Commerce Integrations</span>
          </div>
          <div className="py-2 md:border-r border-zinc-800">
            <span className="text-xl font-bold font-mono text-white block">15ms Index</span>
            <span className="text-[9px] uppercase font-semibold text-zinc-500 font-mono tracking-wider">Database Response</span>
          </div>
          <div className="py-2 border-r border-zinc-800">
            <span className="text-xl font-bold font-mono text-[#00E676] block">Docker Node</span>
            <span className="text-[9px] uppercase font-semibold text-zinc-500 font-mono tracking-wider">Container Integrity</span>
          </div>
          <div className="py-2">
            <span className="text-xl font-bold font-mono text-white block">Python NLP</span>
            <span className="text-[9px] uppercase font-semibold text-zinc-500 font-mono tracking-wider">Pipeline Structuring</span>
          </div>
        </div>

      </div>
    </section>
  );
}
