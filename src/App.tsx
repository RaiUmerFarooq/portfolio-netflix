import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Mail, Phone, MapPin, Github, Linkedin, FileText, ChevronUp, Printer, Sparkles, AlertCircle, Info } from "lucide-react";
import { CV_DATA } from "./data";

// Sub-components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import ResumeHub from "./components/ResumeHub";
import WhoWatching, { PROFILES, Profile } from "./components/WhoWatching";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [isResumeHubOpen, setIsResumeHubOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  // Netflix Profile Watching State
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(() => {
    try {
      const saved = localStorage.getItem("umarflix_profile_id");
      if (saved) {
        const found = PROFILES.find(p => p.id === saved);
        return found || null;
      }
    } catch (e) {}
    return null;
  });

  const handleSelectProfile = (profile: Profile | null) => {
    setSelectedProfile(profile);
    try {
      if (profile) {
        localStorage.setItem("umarflix_profile_id", profile.id);
      } else {
        localStorage.removeItem("umarflix_profile_id");
      }
    } catch (e) {}
  };

  // Scroll to top with smooth animation when profile is changed/switched
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }, [selectedProfile?.id]);

  // Dynamic Section observer for smooth highlight changes
  useEffect(() => {
    const sections: string[] = ["home"];
    if (!selectedProfile || (selectedProfile.id !== "client" && selectedProfile.id !== "techlead")) {
      sections.push("about");
    }
    sections.push("seasons");
    if (!selectedProfile || selectedProfile.id !== "client") {
      sections.push("skills");
    }
    if (!selectedProfile || selectedProfile.id !== "techlead") {
      sections.push("subscribe");
    }
    
    const handleScroll = () => {
      // Show/hide scroll top trigger
      setShowScrollTop(window.scrollY > 400);

      const scrollPosition = window.scrollY + 160; // offset for nav heights
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [selectedProfile]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#141414] text-white selection:bg-[#E50914] selection:text-white">
      <AnimatePresence mode="wait">
        {!selectedProfile && (
          <WhoWatching onSelect={handleSelectProfile} />
        )}
      </AnimatePresence>

      {/* 1. WEBPAGE MODE VIEWPORTS (.no-print handles hiding on actual prints) */}
      <div className="no-print">
        {/* Navigation floating bar */}
        <Navbar
          activeSection={activeSection}
          onPrintCV={() => setIsResumeHubOpen(true)}
          selectedProfile={selectedProfile}
          onSwitchProfile={() => handleSelectProfile(null)}
        />

        {/* Hero Banner Section (Netflix Featured Billboard) */}
        <Hero
          onPrintCV={() => setIsResumeHubOpen(true)}
          onContactClick={() => {
            if (selectedProfile?.id === "techlead") {
              scrollToSection("skills");
            } else {
              scrollToSection("subscribe");
            }
          }}
          selectedProfile={selectedProfile}
        />

        {/* Personal Recommendation Alert Bar */}
        {selectedProfile && (
          <div className="bg-[#E50914] px-6 py-3.5 text-center text-xs md:text-sm font-sans tracking-wide flex items-center justify-center space-x-2 font-semibold">
            <Info size={16} className="shrink-0" />
            <span>{selectedProfile.personalizedTip}</span>
          </div>
        )}

        {/* Cohesive Minimalist About & Statement Section (Netflix Show Details) */}
        {(!selectedProfile || (selectedProfile.id !== "client" && selectedProfile.id !== "techlead")) && (
          <section id="about" className="py-20 px-6 bg-[#181818] border-t border-zinc-900">
            <div className="max-w-4xl mx-auto text-left space-y-8">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-widest font-bold text-[#E50914] block">
                  Official Descriptors & Genres
                </span>
                <h2 className="text-3xl sm:text-4xl font-display font-medium tracking-tight text-white">
                  Architectural Standards. Clean Lifecycles.
                </h2>
              </div>
              
              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed font-light text-justify">
                I am a results-oriented Full-Stack Software Engineer with special competence in designing MERN pipelines, highly customized Next.js rendering modules, and secure Python services. Having managed high-traffic storefront deployments for major brands under the <strong>Nishat Mills</strong> umbrella, I specialize in engineering automated ecommerce loops, writing fast database schemas, and accelerating asset delivery speeds in production environments.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
                <div className="border border-zinc-800 p-6 rounded-lg bg-zinc-900/50 hover:bg-zinc-900 transition-colors duration-200">
                  <span className="text-xs text-zinc-500 font-mono block">GENRE 01</span>
                  <h3 className="font-display font-semibold text-base text-white mt-1">
                    E-Commerce Systems
                  </h3>
                  <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                    Deep configuration capability with the Shopify Liquid API, webhooks integrations, and direct custom backend pipelines utilizing Node/Express structures.
                  </p>
                </div>

                <div className="border border-zinc-800 p-6 rounded-lg bg-zinc-900/50 hover:bg-zinc-900 transition-colors duration-200">
                  <span className="text-xs text-zinc-500 font-mono block">GENRE 02</span>
                  <h3 className="font-display font-semibold text-base text-white mt-1">
                    AI Pipeline NLP
                  </h3>
                  <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                    Practical experience with prompt training, zero-shot structured text parsing, parquet dataset annotation pipelines and meteorlogical forecasting matrices.
                  </p>
                </div>

                <div className="border border-zinc-800 p-6 rounded-lg bg-zinc-900/50 hover:bg-zinc-900 transition-colors duration-200">
                  <span className="text-xs text-zinc-500 font-mono block">CHARACTERISTICS</span>
                  <h3 className="font-display font-semibold text-base text-white mt-1">
                    This Show Is...
                  </h3>
                  <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                    Highly efficient, strictly type-safe, built with scalable microservice containers, automated testing rigs, and sub-100ms response timelines.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Master Netflix Catalog: Theme seasons (Experience) & Episode selector (Projects) combined */}
        <section id="seasons" className="bg-[#141414] py-16">
          {/* We keep dynamic controls inside these custom reworked components */}
          <Projects />
          
          {(!selectedProfile || (selectedProfile.id !== "client" && selectedProfile.id !== "techlead")) && (
            <Experience />
          )}
        </section>

        {/* Competency inventory dashboard (Styled as Top 10 lists) */}
        {(!selectedProfile || selectedProfile.id !== "client") && (
          <Skills />
        )}

        {/* Interactive validated secure Contact endpoint (Subscribe area) */}
        {(!selectedProfile || selectedProfile.id !== "techlead") && (
          <Contact />
        )}

        {/* Masterful polished footer block */}
        <footer className="bg-black text-zinc-400 py-16 px-6 relative overflow-hidden border-t border-zinc-900">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <span className="font-sans font-black text-xl tracking-tighter text-red-650 uppercase">UMARFLIX</span>
              <p className="text-xs text-zinc-500 leading-relaxed max-w-sm">
                Empowering brands and systems with modern full-stack developer architecture, e-commerce integrations, and high-performance automated codebases.
              </p>
            </div>

            <div>
              <h4 className="text-white text-xs font-semibold uppercase tracking-wider mb-4">Explore</h4>
              <ul className="space-y-2 text-xs">
                <li><a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection("home"); }} className="hover:underline">Home (Featured)</a></li>
                {(!selectedProfile || (selectedProfile.id !== "client" && selectedProfile.id !== "techlead")) && (
                  <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection("about"); }} className="hover:underline">Genres & Info</a></li>
                )}
                <li><a href="#seasons" onClick={(e) => { e.preventDefault(); scrollToSection("seasons"); }} className="hover:underline">Projects & Shows</a></li>
                {(!selectedProfile || selectedProfile.id !== "client") && (
                  <li><a href="#skills" onClick={(e) => { e.preventDefault(); scrollToSection("skills"); }} className="hover:underline">Top Skills</a></li>
                )}
                {(!selectedProfile || selectedProfile.id !== "techlead") && (
                  <li><a href="#subscribe" onClick={(e) => { e.preventDefault(); scrollToSection("subscribe"); }} className="hover:underline">Renew Services</a></li>
                )}
              </ul>
            </div>

            <div>
              <h4 className="text-white text-xs font-semibold uppercase tracking-wider mb-4">References</h4>
              <ul className="space-y-2 text-xs">
                <li><a href="https://github.com/raifarooq" target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub</a></li>
                <li><a href="https://linkedin.com/in/raifarooq" target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn</a></li>
                <li><button onClick={() => setIsResumeHubOpen(true)} className="hover:underline text-left">Interactive CV Hub</button></li>
              </ul>
            </div>

            <div className="space-y-3 text-xs">
              <h4 className="text-white text-xs font-semibold uppercase tracking-wider">Subscriber Support</h4>
              <p className="text-zinc-500">Address: {CV_DATA.contact.location}</p>
              <p className="text-zinc-500">Active Email: {CV_DATA.contact.email}</p>
              <p className="text-zinc-500">MERN Pipeline Version: 2.4.0</p>
            </div>
          </div>

          <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-zinc-600 font-mono">
            <span>© {new Date().getFullYear()} Umar Farooq. Created with pristine design pairings.</span>
            <span>Umarflix Streaming Service</span>
          </div>
        </footer>

        {/* Float action button: Scroll to Top */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="fixed bottom-6 right-6 z-45 p-3 bg-red-600 hover:bg-red-700 text-white shadow-lg rounded-full cursor-pointer transition-colors"
              title="Return to top"
            >
              <ChevronUp size={18} />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Modal: Traditional A4 paper printable layout preview hub */}
        <ResumeHub
          isOpen={isResumeHubOpen}
          onClose={() => setIsResumeHubOpen(false)}
        />
      </div>


      {/* 2. PRINT-READY STANDALONE HIGH-FIDELITY paper-document layout. 
          When standard Ctrl+P or print() triggers, .no-print elements slide away and this block takes over 100% space!
          This is extremely polished, mimicking physical paper resume structures without any clutter. */}
      <div className="print-only hidden p-10 bg-white text-slate-950 font-sans leading-relaxed text-xs">
        <div className="text-center pb-6 mb-6 border-b-2 border-slate-900">
          <h1 className="text-2xl font-bold tracking-tight text-slate-950 uppercase mb-1">{CV_DATA.name}</h1>
          <p className="text-xs uppercase font-mono tracking-widest text-[#444] font-semibold">{CV_DATA.title}</p>
          
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-[10px] text-slate-600 mt-3 font-mono">
            <span>Email: {CV_DATA.contact.email}</span>
            <span>•</span>
            <span>Phone: {CV_DATA.contact.phone}</span>
            <span>•</span>
            <span>Base: {CV_DATA.contact.location}</span>
          </div>

          <div className="flex justify-center gap-4 text-[9px] text-[#444] mt-1 font-mono">
            <span>GitHub: {CV_DATA.contact.github}</span>
            <span>|</span>
            <span>LinkedIn: {CV_DATA.contact.linkedin}</span>
          </div>
        </div>

        {/* Summary block */}
        <div className="mb-5">
          <h2 className="text-[10px] uppercase font-mono font-bold text-slate-950 border-b border-slate-300 pb-1 mb-2">
            Professional Summary
          </h2>
          <p className="text-[10px] text-[#222] text-justify leading-relaxed font-normal">
            {CV_DATA.summary}
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="mb-5">
          <h2 className="text-[10px] uppercase font-mono font-bold text-slate-950 border-b border-slate-300 pb-1 mb-2.5">
            Employment Timeline
          </h2>
          {CV_DATA.experiences.map((exp) => (
            <div key={exp.id} className="mb-3 space-y-0.5 text-[10px]">
              <div className="flex justify-between font-bold text-[#111]">
                <span>{exp.role}</span>
                <span className="font-mono text-[#555]">{exp.duration}</span>
              </div>
              <div className="flex justify-between text-[#555] italic">
                <span>{exp.company}</span>
                <span>{exp.location}</span>
              </div>
              <ul className="list-disc list-inside space-y-1 pt-1.5 text-[#222] font-light text-justify pl-1">
                {exp.description.map((bullet, idx) => (
                  <li key={idx} className="indent-[10px] text-[10px]">
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Portfolio completed projects */}
        <div className="mb-5">
          <h2 className="text-[10px] uppercase font-mono font-bold text-slate-950 border-b border-slate-300 pb-1 mb-2.5">
            Key Completed Projects
          </h2>
          <div className="space-y-3.5">
            {CV_DATA.projects.map((proj) => (
              <div key={proj.id} className="space-y-0.5 text-[10px]">
                <div className="flex justify-between font-bold text-[#111]">
                  <span>{proj.title}</span>
                  <span className="font-mono text-[#555]">{proj.date}</span>
                </div>
                <div className="text-[#444] text-[9px] font-mono">
                  <strong>Stack Configuration:</strong> {proj.technologies.join(", ")}
                </div>
                <ul className="list-disc list-inside space-y-0.5 text-[#222] font-light pl-1">
                  {proj.contributions.map((con, cIdx) => (
                    <li key={cIdx} className="indent-[10px]">
                      {con}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Academic detail */}
        <div className="mb-5">
          <h2 className="text-[10px] uppercase font-mono font-bold text-slate-900 border-b border-slate-300 pb-1 mb-2">
            Education
          </h2>
          {CV_DATA.education.map((edu, idx) => (
            <div key={idx} className="space-y-0.5 text-[10px]">
              <div className="flex justify-between font-bold text-[#111]">
                <span>{edu.degree}</span>
                <span className="font-mono text-[#555]">{edu.duration}</span>
              </div>
              <div className="text-[#333] font-medium">{edu.institution}, {edu.location}</div>
              <ul className="list-disc list-inside space-y-0.5 text-[#222] font-light pl-1">
                {edu.details.map((bullet, dIdx) => (
                  <li key={dIdx} className="indent-[10px]">
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Skills inventory matrix */}
        <div>
          <h2 className="text-[10px] uppercase font-mono font-bold text-slate-900 border-b border-slate-300 pb-1 mb-2">
            Technical Competency Inventory
          </h2>
          <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-[10px]">
            {CV_DATA.skills.map((item, idx) => (
              <div key={idx} className="space-y-px">
                <span className="font-bold text-[#111]">{item.category}:</span>
                <span className="text-[#555]">{item.skills.join(", ")}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
