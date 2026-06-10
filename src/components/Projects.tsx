import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, ExternalLink, Github, ChevronDown, ChevronUp, Calendar, Clock, Star, Film } from "lucide-react";
import { CV_DATA } from "../data";

interface Episode {
  id: string;
  episodeNumber: number;
  title: string;
  subtitle: string;
  durationText: string;
  synopsis: string;
  contributions: string[];
  technologies: string[];
  githubLink?: string;
  liveLink?: string;
  date: string;
  thumbnailUrl: string;
}

const SEASON_2_EPISODES: Episode[] = [
  {
    id: "pumagas",
    episodeNumber: 1,
    title: "Puma Gas Engine",
    subtitle: "Enterprise Full-Stack Commerce",
    durationText: "2 Months Build",
    synopsis: "Behind the scenes of an enterprise digital portal. Architected a heavy consumer transaction engine supporting localized payments and secure order pipelines with CI/CD automation capsules.",
    contributions: [
      "Constructed a high-performance shopping cart engine and integrated security-hardened transaction pipelines with local payment systems.",
      "Streamlined operational deployments by configuring custom Git-based CI/CD workflows and wrapping services in Docker container capsules.",
      "Enhanced product search indexing speeds significantly, resulting in much faster average page loads and a lightweight user session."
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "CI/CD", "Docker"],
    githubLink: "https://github.com/raifarooq/pumagas-ecommerce",
    liveLink: "https://pumagas.com.pk",
    date: "Jan 2025 – Feb 2025",
    thumbnailUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400&h=250"
  },
  {
    id: "llm-annotation",
    episodeNumber: 2,
    title: "The Structured Annotator",
    subtitle: "Automated Parquet NLP Pipeline",
    durationText: "NLP Production",
    synopsis: "Solving semantic label bottlenecks. Engineered an automatic dataset annotation workflow powered by LLM processing pipelines, converting thousands of text logs into strict parquet structures.",
    contributions: [
      "Wrote an executive pipeline processing thousands of loose text fragments, organizing metadata into clean parquet schemas.",
      "Accelerated standard indexing cycles and drastically reduced semantic classification labor overhead for downstream ML models.",
      "Leveraged structured output constraints (JSON/Pydantic schemas) to guarantee data validation standards."
    ],
    technologies: ["Python", "LLM APIs", "JSON/Pydantic", "Git", "GitHub"],
    githubLink: "https://github.com/raifarooq/llm-dataset-annotation",
    date: "Feb 2025",
    thumbnailUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400&h=250"
  },
  {
    id: "weather-llm",
    episodeNumber: 3,
    title: "Meteorological Analytics Cluster",
    subtitle: "Climate Grid Demand Telemetry",
    durationText: "Analytics System",
    synopsis: "Correlating climate archives with energy grids. Formulated a predictive LLM intelligence interface enabling regional managers to forecast load peaks based on historical weather events.",
    contributions: [
      "Processed extensive historical meteorological archives juxtaposed with electricity grid telemetry data.",
      "Integrated LLM reasoning capabilities to generate automated forecasting reports highlighting seasonal grid load peaks.",
      "Formulated insightful dashboards that allow grid managers to predict storm impact and adjust reserves dynamically."
    ],
    technologies: ["Python", "LLM Models", "Data Analytics", "Git", "GitHub"],
    githubLink: "https://github.com/raifarooq/weather-electricity-analysis-llm",
    date: "Mar 2025",
    thumbnailUrl: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&q=80&w=400&h=250"
  }
];

const SEASON_1_EPISODES: Episode[] = [
  {
    id: "solar-sharing",
    episodeNumber: 1,
    title: "Peer-to-Peer Grid Simulator",
    subtitle: "Autonomous Cellular Energy Trades",
    durationText: "FAST NUCES FYP",
    synopsis: "Umar's senior thesis milestone. Engineered a full mobile grid-trading controller utilizing Python serverless backends to manage decentralized grid exchanges among modular consumers.",
    contributions: [
      "Architected a robust serverless backend on AWS utilizing Python to process real-time electricity distribution logs.",
      "Implemented secure JWT communication and RESTful APIs connecting IoT-style simulation nodes with a cellular mobile controller.",
      "Built a beautiful, real-time energy tracking dashboard in React Native for immediate tracking of generated vs. traded load."
    ],
    technologies: ["Java", "Python", "React Native", "Rest APIs", "AWS"],
    githubLink: "https://github.com/raifarooq/solar-electricity-sharing",
    date: "Aug 2024 – May 2025",
    thumbnailUrl: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=400&h=250"
  },
  {
    id: "arabic-dictionary",
    episodeNumber: 2,
    title: "The Modern Lexicon Codex",
    subtitle: "Highly-Indexed Multilingual Mappings",
    durationText: "Classic DB System",
    synopsis: "High-precision offline dictionaries. Designed specialized semantic SQL mapping structures in JDBC, optimizing text query retrievals under 15ms for local, responsive devices.",
    contributions: [
      "Crafted a neat structural schema using clean OOP principles in Java and designed highly direct SQL queries.",
      "Integrated JDBC drivers for lightning-fast dictionary word search retrievals to keep UI responsiveness under 15ms.",
      "Layered custom search matching algorithms capable of handling standard typos and letter vocalizations beautifully."
    ],
    technologies: ["Java", "SQL", "JDBC Connection", "OOP", "DBMS Layouts"],
    githubLink: "https://github.com/raifarooq/multilingual-dictionary",
    date: "Aug 2024 – Jan 2025",
    thumbnailUrl: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=400&h=250"
  }
];

export default function Projects() {
  const [activeSeason, setActiveSeason] = useState<2 | 1>(2);
  const [expandedEpisodeId, setExpandedEpisodeId] = useState<string | null>("pumagas");

  React.useEffect(() => {
    const handleOpenProject = (e: Event) => {
      const customEvent = e as CustomEvent<{ id: string }>;
      const id = customEvent.detail?.id;
      if (!id) return;
      const isInS2 = SEASON_2_EPISODES.some(ep => ep.id === id);
      if (isInS2) {
        setActiveSeason(2);
      } else {
        setActiveSeason(1);
      }
      setExpandedEpisodeId(id);

      // Scroll to target element
      setTimeout(() => {
        const target = document.getElementById(`episode-${id}`);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 400);
    };

    window.addEventListener("open-project", handleOpenProject);
    return () => window.removeEventListener("open-project", handleOpenProject);
  }, []);

  const episodes = activeSeason === 2 ? SEASON_2_EPISODES : SEASON_1_EPISODES;

  const toggleEpisode = (id: string) => {
    if (expandedEpisodeId === id) {
      setExpandedEpisodeId(null);
    } else {
      setExpandedEpisodeId(id);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 no-print">
      {/* Reworked header to resemble a Netflix row title */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-zinc-800 pb-4 mb-8">
        <div>
          <span className="text-red-650 font-mono text-xs font-bold uppercase tracking-widest block mb-1">
            Browse the Stream
          </span>
          <h2 className="text-2xl sm:text-3xl font-sans font-black tracking-tight text-white uppercase">
            Episodes & Project Specifications
          </h2>
        </div>

        {/* Dynamic Season Tab Selectors resembling Netflix Season Dropdowns */}
        <div className="flex items-center space-x-2 mt-4 sm:mt-0 bg-[#2b2b2b]/30 p-1 rounded-md border border-zinc-800">
          <button
            onClick={() => {
              setActiveSeason(2);
              setExpandedEpisodeId("pumagas");
            }}
            className={`px-4 py-2 text-xs font-bold rounded-sm transition-all cursor-pointer ${
              activeSeason === 2
                ? "bg-[#E50914] text-white shadow-md"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            S2: Enterprise Era
          </button>
          <button
            onClick={() => {
              setActiveSeason(1);
              setExpandedEpisodeId("solar-sharing");
            }}
            className={`px-4 py-2 text-xs font-bold rounded-sm transition-all cursor-pointer ${
              activeSeason === 1
                ? "bg-[#E50914] text-white shadow-md"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            S1: Foundations
          </button>
        </div>
      </div>

      {/* Episode Catalog Area */}
      <div className="space-y-4">
        {episodes.map((ep) => {
          const isExpanded = expandedEpisodeId === ep.id;
          return (
            <div
              key={ep.id}
              id={`episode-${ep.id}`}
              className={`border rounded-lg transition-colors overflow-hidden ${
                isExpanded
                  ? "bg-zinc-900 border-zinc-700"
                  : "bg-zinc-950/40 border-zinc-900 hover:border-zinc-800"
              }`}
            >
              {/* Header Panel summarizing episode */}
              <div
                onClick={() => toggleEpisode(ep.id)}
                className="p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 cursor-pointer select-none"
              >
                <div className="flex items-start sm:items-center space-x-4 sm:space-x-6">
                  {/* Episode Index */}
                  <span className="text-zinc-600 font-sans font-black text-xl sm:text-2xl w-6 shrink-0 text-center">
                    {ep.episodeNumber}
                  </span>

                  {/* Thumbnail Frame */}
                  <div className="relative w-24 h-16 sm:w-32 sm:h-20 bg-zinc-800 rounded-sm overflow-hidden shrink-0 border border-zinc-700/50 group">
                    <img
                      src={ep.thumbnailUrl}
                      alt={ep.title}
                      className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/25 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play size={16} className="text-white fill-white" />
                    </div>
                  </div>

                  {/* Descriptions */}
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
                        {ep.title}
                      </h3>
                      <span className="text-red-500 font-mono text-[10px] font-bold">
                        {ep.durationText}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 font-medium font-sans">
                      {ep.subtitle}
                    </p>
                    <p className="text-xs text-zinc-500 font-light max-w-xl line-clamp-1 sm:line-clamp-2">
                      {ep.synopsis}
                    </p>
                  </div>
                </div>

                {/* Dropdown triggers */}
                <div className="self-end sm:self-center shrink-0 text-zinc-500 hover:text-white transition-colors">
                  {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
              </div>

              {/* Collapsible SPEC ACCORDION */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 pt-2 border-t border-zinc-800/85 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-zinc-900/90 text-sm">
                      {/* Left: Contributions list */}
                      <div className="lg:col-span-8 space-y-4">
                        <div className="space-y-1">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-[#00E676] font-bold block">
                            Episode Synopsis
                          </span>
                          <p className="text-xs text-zinc-300 leading-relaxed font-light">
                            {ep.synopsis}
                          </p>
                        </div>

                        <div className="space-y-2">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-bold block">
                            Production Chronology & Bulletins
                          </span>
                          <ul className="space-y-2 text-xs text-zinc-300">
                            {ep.contributions.map((con, idx) => (
                              <li key={idx} className="flex items-start space-x-2">
                                <span className="text-red-500 mt-1 shrink-0">•</span>
                                <span className="font-light leading-relaxed">{con}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Right: Technologies used & Links */}
                      <div className="lg:col-span-4 space-y-4 lg:border-l lg:border-zinc-800 lg:pl-6">
                        <div className="space-y-1.5">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-bold block">
                            Airing Date
                          </span>
                          <span className="text-xs font-semibold text-white font-mono flex items-center">
                            <Calendar size={12} className="mr-1.5 text-zinc-500" />
                            {ep.date}
                          </span>
                        </div>

                        <div className="space-y-2">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 font-bold block">
                            Episode Cast & Stack
                          </span>
                          <div className="flex flex-wrap gap-1">
                            {ep.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-2 py-1 bg-zinc-950 text-zinc-300 border border-zinc-800 text-[10px] font-mono rounded-sm"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Interactive Play actions */}
                        <div className="space-y-2 pt-3">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 font-bold block">
                            Source Feeds
                          </span>
                          <div className="flex flex-col gap-2">
                            {ep.githubLink && (
                              <a
                                href={ep.githubLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center space-x-2 px-4 py-2 bg-white hover:bg-zinc-200 text-black font-semibold text-xs rounded transition-colors"
                              >
                                <Github size={13} />
                                <span>Source Code</span>
                              </a>
                            )}
                            {ep.liveLink && (
                              <a
                                href={ep.liveLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center space-x-2 px-4 py-2 bg-red-650 hover:bg-red-700 text-white font-semibold text-xs rounded transition-colors"
                              >
                                <ExternalLink size={13} />
                                <span>Run Live Stream</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
