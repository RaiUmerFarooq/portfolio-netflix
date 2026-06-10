import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Briefcase, Terminal, Lightbulb, Users, Play } from "lucide-react";

export interface Profile {
  id: string;
  name: string;
  color: string;
  icon: React.ReactNode;
  bgClass: string;
  personalizedTip: string;
}

export const PROFILES: Profile[] = [
  {
    id: "recruiter",
    name: "Recruiter",
    color: "#E50914",
    icon: <Briefcase size={44} className="text-white" />,
    bgClass: "bg-[#E50914]",
    personalizedTip: "RECOMMENDED SHOW: Season 2 (Enterprise & Nishat Mills) is a 98% Match for your requirements!"
  },
  {
    id: "techlead",
    name: "Tech Lead",
    color: "#0080FF",
    icon: <Terminal size={44} className="text-white" />,
    bgClass: "bg-[#0080FF]",
    personalizedTip: "RECOMMENDED SHOW: Episode 3 (LLM Annotations) showing structured schema constraints and validation pipeline."
  },
  {
    id: "client",
    name: "Client",
    color: "#00E676",
    icon: <Lightbulb size={44} className="text-white" />,
    bgClass: "bg-[#00E676]",
    personalizedTip: "RECOMMENDED SHOW: Season 2, Episode 1 & 2 showcasing multi-million traffic Shopify customizations and Pumagas.com.pk!"
  },
  {
    id: "visitor",
    name: "Explorer",
    color: "#FFEA00",
    icon: <Users size={44} className="text-black" />,
    bgClass: "bg-[#FFEA00]",
    personalizedTip: "RECOMMENDED SHOW: A general retrospective of Umar's career highlights and engineering portfolios."
  }
];

interface WhoWatchingProps {
  onSelect: (profile: Profile) => void;
}

export default function WhoWatching({ onSelect }: WhoWatchingProps) {
  const [tudumProfile, setTudumProfile] = useState<Profile | null>(null);

  const handleProfileClick = (profile: Profile) => {
    setTudumProfile(profile);
    // Wait for the cinematic TUDUM animation before unlocking the app
    setTimeout(() => {
      onSelect(profile);
    }, 2400);
  };

  return (
    <div className="fixed inset-0 z-[200] bg-[#141414] flex flex-col items-center justify-center text-white select-none">
      <AnimatePresence mode="wait">
        {!tudumProfile ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center space-y-8 px-6 text-center"
          >
            {/* Minimal logo top left or top center */}
            <div className="absolute top-8 left-8 sm:left-16">
              <span className="font-sans font-black tracking-tighter text-red-600 text-2xl uppercase">
                UMARFLIX
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-sans font-medium tracking-wide">
              Who's watching?
            </h1>

            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 pt-4">
              {PROFILES.map((profile) => (
                <motion.div
                  key={profile.id}
                  onClick={() => handleProfileClick(profile)}
                  className="flex flex-col items-center space-y-3 cursor-pointer group"
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  {/* Profile Avatar Frame resembling Netflix profile borders */}
                  <div className={`w-28 h-28 sm:w-32 sm:h-32 rounded-md ${profile.bgClass} flex items-center justify-center border-4 border-transparent group-hover:border-white transition-all duration-200 shadow-lg overflow-hidden`}>
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    >
                      {profile.icon}
                    </motion.div>
                  </div>
                  <span className="text-zinc-400 group-hover:text-white text-sm sm:text-base font-light transition-colors">
                    {profile.name}
                  </span>
                </motion.div>
              ))}
            </div>

            <button className="px-6 py-2 border border-zinc-500 hover:border-white hover:text-white text-zinc-500 text-xs sm:text-sm font-light mt-12 transition-all tracking-widest uppercase cursor-pointer">
              Manage Profiles
            </button>
          </motion.div>
        ) : (
          /* CINEMATIC TUDUM ANIMATION SECTION */
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black flex flex-col items-center justify-center z-50 overflow-hidden"
          >
            {/* Cinematic background flare */}
            <motion.div
              initial={{ opacity: 0.2, scale: 0.5 }}
              animate={{ opacity: [0.2, 0.8, 1, 0], scale: [0.5, 1.2, 1.8, 2.5] }}
              transition={{ duration: 2.2, ease: "easeOut" }}
              className="absolute w-96 h-96 rounded-full bg-red-600/30 blur-[100px] pointer-events-none"
            />

            {/* Glowing cinematic intro word "UMAR" */}
            <motion.h1
              initial={{ scale: 0.5, opacity: 0, letterSpacing: "-0.05em" }}
              animate={{ 
                scale: [0.5, 1.05, 1.1, 4.5], 
                opacity: [0, 1, 1, 0], 
                letterSpacing: ["-0.05em", "0.05em", "0.15em", "0.40em"] 
              }}
              transition={{ duration: 2.2, times: [0, 0.45, 0.7, 1], ease: "easeInOut" }}
              className="text-red-650 font-sans font-black text-6xl sm:text-8xl tracking-widest z-10 filter drop-shadow-[0_0_15px_rgba(229,9,20,0.6)]"
            >
              UMAR
            </motion.h1>

            {/* Sound mimicking visual drum beat pulse */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [0.8, 1.3, 1.8, 2], opacity: [0, 0.5, 0.2, 0] }}
              transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
              className="absolute w-[500px] h-[500px] border border-red-500/10 rounded-full"
            />
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 1.8, delay: 0.3 }}
              className="absolute bottom-16 text-zinc-500 font-mono text-[10px] uppercase tracking-[0.3em]"
            >
              TUDUM • Preparing recommended shows
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
