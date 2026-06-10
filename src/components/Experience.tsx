import React from "react";
import { motion } from "motion/react";
import { Briefcase, Calendar, MapPin, Award, GraduationCap, Building, Film } from "lucide-react";
import { CV_DATA } from "../data";

export default function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  return (
    <div className="max-w-6xl mx-auto px-6 mt-20 no-print">
      {/* Category Title resembling Netflix section header */}
      <div className="border-b border-zinc-800 pb-4 mb-10 flex items-center space-x-3">
        <Film className="text-red-650" size={20} />
        <div>
          <span className="text-red-650 font-mono text-[10px] font-bold uppercase tracking-widest block">
            PRODUCTION HISTORY
          </span>
          <h2 className="text-xl sm:text-2xl font-sans font-black tracking-tight text-white uppercase">
            Milestones, Tenure & Executive Backgrounds
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Professional Experience Column */}
        <div className="lg:col-span-7 space-y-6">
          <h3 className="text-sm font-semibold tracking-wider text-zinc-300 font-mono uppercase flex items-center space-x-2 border-b border-zinc-850 pb-2.5">
            <Briefcase size={14} className="text-red-500" />
            <span>Career Journey / Main Sequence</span>
          </h3>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-6"
          >
            {CV_DATA.experiences.map((exp) => (
              <motion.div
                key={exp.id}
                variants={itemVariants}
                className="relative pl-6 border-l-2 border-red-600/30 hover:border-red-600 transition-colors duration-300 group"
              >
                {/* Timeline red circle indicator */}
                <div className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-zinc-950 border border-red-650 group-hover:bg-red-600 group-hover:scale-125 transition-all duration-300" />

                <div className="flex flex-col space-y-1">
                  <div className="flex flex-wrap items-start justify-between gap-1">
                    <div>
                      <h4 className="text-sm sm:text-base font-bold text-white tracking-tight group-hover:text-red-400 transition-colors">
                        {exp.role}
                      </h4>
                      <div className="text-xs font-semibold text-zinc-300 flex items-center space-x-1 mt-0.5">
                        <Building size={11} className="text-zinc-500" />
                        <span>{exp.company}</span>
                      </div>
                    </div>
                    <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded bg-red-650/15 border border-red-650/30 text-red-400 font-mono text-[9px] font-bold uppercase">
                      <Calendar size={9} />
                      <span>{exp.duration}</span>
                    </span>
                  </div>

                  <div className="text-[10px] text-zinc-500 flex items-center space-x-1">
                    <MapPin size={10} />
                    <span>{exp.location}</span>
                  </div>

                  {/* Bullet accomplishments */}
                  <ul className="space-y-1.5 pt-3 text-xs text-zinc-400 font-sans leading-relaxed tracking-wide font-light">
                    {exp.description.map((bullet, idx) => (
                      <li key={idx} className="flex items-start space-x-1.5">
                        <span className="text-red-500 mt-1 shrink-0">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack */}
                  {exp.technologies && (
                    <div className="flex flex-wrap gap-1 pt-3">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-1.5 py-0.5 bg-zinc-900 border border-zinc-800 text-zinc-300 text-[9px] font-mono rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Education & Leadership Columns */}
        <div className="lg:col-span-5 space-y-10">
          {/* Education Block */}
          <div className="space-y-6">
            <h3 className="text-sm font-semibold tracking-wider text-zinc-300 font-mono uppercase flex items-center space-x-2 border-b border-zinc-850 pb-2.5">
              <GraduationCap size={14} className="text-red-500" />
              <span>Prequel: Academic Foundations</span>
            </h3>

            <div className="space-y-6">
              {CV_DATA.education.map((edu, idx) => (
                <div
                  key={idx}
                  className="relative pl-6 border-l-2 border-zinc-800"
                >
                  <div className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-zinc-950 border border-zinc-700" />

                  <div className="flex flex-col space-y-1">
                    <div className="flex flex-wrap items-start justify-between gap-1">
                      <h4 className="text-sm font-bold text-white tracking-tight">
                        {edu.degree}
                      </h4>
                      <span className="text-[9px] font-mono text-zinc-500 font-bold">
                        {edu.duration}
                      </span>
                    </div>

                    <div className="text-xs text-zinc-300 font-semibold">
                      {edu.institution}
                    </div>

                    <div className="text-[10px] text-zinc-500 flex items-center space-x-1">
                      <MapPin size={9} />
                      <span>{edu.location}</span>
                    </div>

                    <ul className="space-y-1 pt-2 text-xs text-zinc-400 font-light leading-relaxed">
                      {edu.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex items-start space-x-1.5">
                          <span className="text-zinc-650">•</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Leaderships Block */}
          <div className="space-y-6">
            <h3 className="text-sm font-semibold tracking-wider text-zinc-300 font-mono uppercase flex items-center space-x-2 border-b border-zinc-850 pb-2.5">
              <Award size={14} className="text-red-500" />
              <span>Behind the Scenes: Leadership</span>
            </h3>

            <div className="space-y-6">
              {CV_DATA.volunteers.map((vol, idx) => (
                <div
                  key={idx}
                  className="relative pl-6 border-l-2 border-zinc-805"
                >
                  <div className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-zinc-950 border border-zinc-700" />

                  <div className="flex flex-col space-y-1">
                    <div className="flex flex-wrap items-start justify-between gap-1">
                      <h4 className="text-xs font-bold text-white uppercase tracking-wide">
                        {vol.role}
                      </h4>
                      <span className="text-[9px] font-mono text-zinc-500 font-semibold">
                        {vol.duration}
                      </span>
                    </div>

                    <div className="text-xs font-semibold text-zinc-300">
                      {vol.society}
                    </div>

                    <ul className="space-y-1 pt-2 text-xs text-zinc-400 font-light leading-relaxed">
                      {vol.details.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start space-x-1.5">
                          <span className="text-zinc-650">•</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
