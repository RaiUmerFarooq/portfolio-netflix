import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Printer, Copy, Check, FileText, Download, ExternalLink, Mail, Phone, MapPin, Sparkles } from "lucide-react";
import { CV_DATA } from "../data";

interface ResumeHubProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeHub({ isOpen, onClose }: ResumeHubProps) {
  const [copied, setCopied] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyMarkdown = () => {
    const md = `
# ${CV_DATA.name}
**Full-Stack Software Engineer & E-Commerce Expert**
- Phone: ${CV_DATA.contact.phone}
- Email: ${CV_DATA.contact.email}
- GitHub: ${CV_DATA.contact.github}
- LinkedIn: ${CV_DATA.contact.linkedin}

## Professional Summary
${CV_DATA.summary}

## Professional Experience
### ${CV_DATA.experiences[0].role} | ${CV_DATA.experiences[0].company}
*${CV_DATA.experiences[0].duration}*
${CV_DATA.experiences[0].description.map(line => `- ${line}`).join("\n")}

## Projects
${CV_DATA.projects.map(p => `
### ${p.title} (${p.date})
- Technologies: ${p.technologies.join(", ")}
${p.contributions.map(line => `- ${line}`).join("\n")}
`).join("\n")}

## Education
### ${CV_DATA.education[0].degree}
*${CV_DATA.education[0].institution} (${CV_DATA.education[0].duration})*
${CV_DATA.education[0].details.map(line => `- ${line}`).join("\n")}

## Key Skills
- Languages: ${CV_DATA.skills[0].skills.join(", ")}
- Web Dev: ${CV_DATA.skills[1].skills.join(", ")}
- Databases: ${CV_DATA.skills[2].skills.join(", ")}
- Tools: ${CV_DATA.skills[3].skills.join(", ")}
    `;

    navigator.clipboard.writeText(md.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-6 md:p-10 bg-black/90 backdrop-blur-md no-print overflow-y-auto">
        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative w-full max-w-4xl bg-[#0A0A0B] shadow-2xl rounded-none sm:rounded-2xl border border-white/10 overflow-hidden flex flex-col my-auto max-h-[96vh]"
        >
          {/* Header Controls Panel */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#0F0F10] backdrop-blur-xs select-none">
            <div className="flex items-center space-x-2.5">
              <span className="p-1.5 bg-white text-black rounded-lg">
                <FileText size={16} />
              </span>
              <div>
                <h3 className="font-serif font-light text-sm text-white">Umar Farooq's High-Fidelity Resume Hub</h3>
                <span className="text-[10px] font-mono text-zinc-500">PDF Generator & Print Layout Sandbox</span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              {/* Copy Markdown button */}
              <button
                onClick={handleCopyMarkdown}
                className="flex items-center space-x-1 px-3 py-1.5 border border-white/10 hover:border-white bg-white/5 hover:bg-white/10 text-xs font-mono text-zinc-300 transition-colors rounded-lg cursor-pointer"
                title="Copy Markdown Resume Text"
              >
                {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                <span>{copied ? "Copied!" : "Copy MD"}</span>
              </button>

              {/* Print / Save to PDF Button */}
              <button
                onClick={handlePrint}
                className="flex items-center space-x-1 px-3 py-1.5 bg-white hover:bg-zinc-200 text-black text-xs font-mono font-bold transition-colors rounded-lg cursor-pointer shadow-md"
                title="Print or Save Resume as Traditional PDF document"
              >
                <Printer size={13} />
                <span>Print / Save PDF</span>
              </button>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="p-1.5 text-zinc-400 hover:text-white hover:bg-white/5 transition-all rounded-lg cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto bg-[#020202] p-6 sm:p-8 custom-scrollbar">
            {/* Live Document Canvas Box */}
            <div className="w-full max-w-3xl mx-auto bg-white shadow-2xl border border-white/5 p-8 sm:p-12 text-left font-sans text-stone-900 leading-relaxed text-sm relative">
              
              {/* Subtle visual guide corner */}
              <div className="absolute top-0 right-0 p-3 flex space-x-1 select-none pointer-events-none opacity-40">
                <Sparkles size={12} className="text-amber-600" />
                <span className="text-[8px] font-mono uppercase font-bold tracking-widest text-[#111]">A4 Paper Layout</span>
              </div>

              {/* CV Headline */}
              <div className="text-center border-b-2 border-stone-800 pb-6 mb-6">
                <h1 className="text-3xl font-serif font-medium tracking-tight text-stone-950 uppercase">{CV_DATA.name}</h1>
                <p className="text-xs uppercase font-mono tracking-widest text-stone-500 mt-1 font-bold">
                  {CV_DATA.title}
                </p>
                
                {/* Print Anchors */}
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-stone-600 mt-4 font-mono font-medium">
                  <span className="flex items-center space-x-1">
                    <Mail size={12} className="text-[#333]" />
                    <span>{CV_DATA.contact.email}</span>
                  </span>
                  <span className="text-stone-350">•</span>
                  <span className="flex items-center space-x-1">
                    <Phone size={12} className="text-[#333]" />
                    <span>{CV_DATA.contact.phone}</span>
                  </span>
                  <span className="text-stone-350">•</span>
                  <span className="flex items-center space-x-1">
                    <MapPin size={12} className="text-[#333]" />
                    <span>{CV_DATA.contact.location}</span>
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-stone-500 mt-2 font-mono">
                  <a href={CV_DATA.contact.github} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center space-x-1 text-[#333]">
                    <span>GitHub</span>
                    <ExternalLink size={10} />
                  </a>
                  <span>|</span>
                  <a href={CV_DATA.contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center space-x-1 text-[#333]">
                    <span>LinkedIn</span>
                    <ExternalLink size={10} />
                  </a>
                </div>
              </div>

              {/* 1. Professional Objective */}
              <div className="mb-6">
                <h2 className="text-xs font-mono uppercase font-bold text-stone-950 tracking-wider mb-2 pb-1 border-b border-stone-200">
                  Professional Summary
                </h2>
                <p className="text-xs text-stone-750 font-normal leading-relaxed text-justify">
                  {CV_DATA.summary}
                </p>
              </div>

              {/* 2. Employment Timeline */}
              <div className="mb-6">
                <h2 className="text-xs font-mono uppercase font-bold text-stone-950 tracking-wider mb-3 pb-1 border-b border-stone-200">
                  Professional Experience
                </h2>
                {CV_DATA.experiences.map((exp) => (
                  <div key={exp.id} className="space-y-1 text-xs">
                    <div className="flex items-center justify-between font-bold text-[#0A0A0B]">
                      <span>{exp.role}</span>
                      <span className="font-mono text-stone-500">{exp.duration}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-stone-600 font-medium">
                      <span>{exp.company}</span>
                      <span>{exp.location}</span>
                    </div>
                    <ul className="list-disc list-inside space-y-1 pt-1.5 text-stone-750 font-light text-justify pl-1">
                      {exp.description.map((bullet, idx) => (
                        <li key={idx} className="indent-xs">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* 3. Core engineering Projects */}
              <div className="mb-6">
                <h2 className="text-xs font-mono uppercase font-bold text-[#0A0A0B] tracking-wider mb-3 pb-1 border-b border-stone-200">
                  Key Completed Projects
                </h2>
                <div className="space-y-4">
                  {CV_DATA.projects.map((proj) => (
                    <div key={proj.id} className="space-y-1 text-xs font-sans">
                      <div className="flex items-center justify-between font-bold text-stone-950">
                        <span>{proj.title}</span>
                        <span className="font-mono text-stone-500">{proj.date}</span>
                      </div>
                      <div className="text-stone-600">
                        <span className="font-mono font-bold text-[10px] uppercase">Engineered With:</span> {proj.technologies.join(", ")}
                      </div>
                      <ul className="list-disc list-inside space-y-1 text-stone-750 font-light text-justify pl-1">
                        {proj.contributions.map((con, cIdx) => (
                          <li key={cIdx} className="indent-xs">
                            {con}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Academy Detail */}
              <div className="mb-6">
                <h2 className="text-xs font-mono uppercase font-bold text-[#0A0A0B] tracking-wider mb-2 pb-1 border-b border-stone-200">
                  Education
                </h2>
                {CV_DATA.education.map((edu, idx) => (
                  <div key={idx} className="space-y-1 text-xs">
                    <div className="flex items-center justify-between font-bold text-stone-950">
                      <span>{edu.degree} — {edu.institution}</span>
                      <span className="font-mono text-stone-500">{edu.duration}</span>
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-stone-750 font-light pl-1">
                      {edu.details.map((bullet, dIdx) => (
                        <li key={dIdx} className="indent-xs">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* 5. Key Expertise */}
              <div>
                <h2 className="text-xs font-mono uppercase font-bold text-[#0A0A0B] tracking-wider mb-2.5 pb-1 border-b border-stone-200">
                  Technical Competency Inventory
                </h2>
                <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs">
                  {CV_DATA.skills.slice(0, 4).map((item, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <span className="font-bold text-stone-950 font-sans block text-[11px]">{item.category}</span>
                      <span className="text-stone-600 block text-[10px] leading-relaxed">{item.skills.join(", ")}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Quick Notice footer */}
          <div className="py-3.5 px-6 bg-[#0F0F10] border-t border-white/10 text-[9px] text-zinc-500 font-mono text-center">
            <span>By selecting "Print / Save PDF", choose "Save as PDF" in your print layout to download Umar Farooq's finalized high-fidelity resume.</span>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
