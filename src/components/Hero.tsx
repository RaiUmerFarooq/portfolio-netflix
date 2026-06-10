import React from "react";
import { motion } from "motion/react";
import { Play, Info, ArrowRight, FileText, Github, Linkedin, Mail, Star } from "lucide-react";
import { CV_DATA } from "../data";
import { Profile } from "./WhoWatching";

interface HeroProps {
  onPrintCV: () => void;
  onContactClick: () => void;
  selectedProfile: Profile | null;
}

export default function Hero({ onPrintCV, onContactClick, selectedProfile }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center pt-28 pb-16 px-6 overflow-hidden bg-black no-print"
    >
      {/* Immersive Dark Gradient Overlays to evoke Netflix billboard cinematic shadow */}
      <div className="absolute inset-0 bg-radial-at-t from-red-950/20 via-black to-black opacity-80" />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#141414] to-transparent z-10" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-20">
        {/* Left: Interactive Billboard Information Block */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 text-red-600 font-sans tracking-[0.25em] text-xs font-black uppercase"
          >
            <span className="inline-block px-1 border border-red-650 bg-red-650 text-white rounded-xs text-[9px] font-bold tracking-normal mr-1">
              N
            </span>
            <span>A UMARFLIX ORIGINAL SERIES</span>
          </motion.div>

          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-4xl sm:text-6xl xl:text-7xl font-sans font-black tracking-tighter text-white leading-none filter drop-shadow-lg uppercase"
            >
              UMAR: <span className="text-red-650 block sm:inline">FULL-STACK</span>
            </motion.h1>
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-xl sm:text-2xl font-serif text-zinc-300 font-medium italic"
            >
              The Next-Gen Architecture Special
            </motion.h2>

            {/* Netflix series rating block / metadata row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-sans font-semibold text-zinc-400 pt-1"
            >
              <span className="text-[#00E676] flex items-center">
                <Star size={13} className="fill-[#00E676] stroke-none mr-1" />
                99% Match
              </span>
              <span className="px-1 border border-zinc-600 text-zinc-300 rounded-xs text-[10px] font-mono leading-none py-0.5">
                R (High-End)
              </span>
              <span>2 Seasons</span>
              <span className="font-mono text-zinc-500">2026 Special</span>
              <span className="text-[10px] bg-zinc-800 text-zinc-200 px-1 rounded-xs uppercase leading-none py-0.5 font-bold">
                Ultra HD 4K
              </span>
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-sm sm:text-base text-zinc-300 max-w-xl leading-relaxed font-sans font-light"
          >
            {selectedProfile ? (
              <span className="text-white font-medium block mb-2 bg-red-650/10 border-l-2 border-red-650 px-3 py-1.5 rounded-r-xs">
                Welcome back, <span className="capitalize text-red-400 font-bold">{selectedProfile.name}</span> Watching. Custom stream configured.
              </span>
            ) : null}
            When high-volume transactions clog checkout queues and distributed databases experience latency spikes, leading Shopify officer Umar Farooq leverages highly integrated MERN pipelines, secure parallel Python logs, and docker-powered server hubs to restore maximum retail throughput.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            {/* Play CTA redirects to contact/onboarding */}
            <button
               onClick={onContactClick}
               className="flex items-center space-x-2 px-6 py-3 bg-white text-black hover:bg-zinc-200 font-sans font-bold text-xs sm:text-sm rounded-md shadow-lg cursor-pointer transition-all active:scale-95 duration-200"
            >
              <Play className="fill-black text-black" size={16} />
              <span>
                {selectedProfile?.id === "techlead" ? "Play / Explore Skills" : "Hire / Play Consultation"}
              </span>
            </button>

            {/* Info CTA triggers resume printable hub */}
            <button
              onClick={onPrintCV}
              className="flex items-center space-x-2 px-6 py-3 bg-zinc-600/40 hover:bg-zinc-600/60 border border-zinc-500/30 text-white font-sans font-bold text-xs sm:text-sm rounded-md shadow-lg cursor-pointer transition-all active:scale-95 duration-200"
            >
              <Info size={16} />
              <span>More Info (Resume Hub)</span>
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex items-center space-x-5 pt-6 text-zinc-500"
          >
            <a
              href={CV_DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-red-500 transition-colors duration-200"
              aria-label="GitHub Profile"
            >
              <Github size={18} />
            </a>
            <a
              href={CV_DATA.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-red-500 transition-colors duration-200"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`mailto:${CV_DATA.contact.email}`}
              className="hover:text-red-500 transition-colors duration-200"
              aria-label="Send Email"
            >
              <Mail size={18} />
            </a>
          </motion.div>
        </div>

        {/* Right: Immersive Poster / Portrait mockup framing */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end items-center relative py-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative w-72 h-[400px] sm:w-80 sm:h-[450px] md:w-88 md:h-[480px] rounded-lg overflow-hidden border border-zinc-800 shadow-2xl group bg-zinc-950"
          >
            {/* Visual media container resembling movie poster card */}
            <div className="absolute inset-0">
              <img
                src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=600&h=800"
                alt="Umar Farooq filmic billboard background"
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
            </div>

            {/* Poster Overlay Graphics */}
            <div className="absolute top-4 left-4 z-10 bg-red-650 text-white font-sans text-[10px] font-extrabold px-2 py-1 uppercase rounded-xs tracking-wider">
              SEASON 2 DEBUT
            </div>

            <div className="absolute bottom-6 left-6 right-6 z-10 p-4 bg-black/65 backdrop-blur-md border border-zinc-800 rounded-md">
              <span className="text-[9px] uppercase font-mono tracking-[0.2em] font-semibold text-red-500 block">ACTIVE STREAM</span>
              <span className="text-sm font-bold text-white font-sans block mt-0.5">Shopify Officer & Full-Stack</span>
              <span className="text-[10px] font-sans text-zinc-400 block mt-1">Nishat Mills Group • Faisalabad</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
