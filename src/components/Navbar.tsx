import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, FileText, Printer, Github, Linkedin, Search, Bell, LogOut, RefreshCw } from "lucide-react";
import { CV_DATA } from "../data";
import { Profile } from "./WhoWatching";

interface NavbarProps {
  activeSection: string;
  onPrintCV: () => void;
  selectedProfile: Profile | null;
  onSwitchProfile: () => void;
}

export default function Navbar({ activeSection, onPrintCV, selectedProfile, onSwitchProfile }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const searchResults = React.useMemo(() => {
    if (!searchQuery.trim()) return { projects: [], skills: [] };
    const q = searchQuery.toLowerCase();

    // Match projects
    const matchedProjects = (CV_DATA.projects || []).filter(p => 
      p.title.toLowerCase().includes(q) || 
      p.description.toLowerCase().includes(q) ||
      p.technologies.some(t => t.toLowerCase().includes(q))
    );

    // Match skills
    const matchedSkills: { name: string; category: string }[] = [];
    (CV_DATA.skills || []).forEach(cat => {
      cat.skills.forEach(skill => {
        if (skill.toLowerCase().includes(q) && !matchedSkills.some(s => s.name === skill)) {
          matchedSkills.push({ name: skill, category: cat.category });
        }
      });
    });

    return { projects: matchedProjects.slice(0, 5), skills: matchedSkills.slice(0, 8) };
  }, [searchQuery]);

  const handleProjectResultClick = (id: string) => {
    setSearchQuery("");
    setIsSearchOpen(false);
    
    // Smooth scroll to the Seasons section
    const element = document.querySelector("#seasons");
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }

    // Trigger opening the project (episodes) via dynamic CustomEvent matching the listener
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent("open-project", { detail: { id } }));
    }, 350);
  };

  const handleSkillResultClick = () => {
    setSearchQuery("");
    setIsSearchOpen(false);
    
    const element = document.querySelector("#skills");
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  const navItems = React.useMemo(() => {
    let items = [
      { label: "Home", href: "#home" },
      { label: "Genres & About", href: "#about" },
      { label: "Seasons & Shows", href: "#seasons" },
      { label: "Top Skills", href: "#skills" },
      { label: "Renew Services", href: "#subscribe" },
    ];
    if (selectedProfile?.id === "client") {
      items = [
        { label: "Home", href: "#home" },
        { label: "Projects & Shows", href: "#seasons" },
        { label: "Renew Services", href: "#subscribe" },
      ];
    } else if (selectedProfile?.id === "techlead") {
      items = [
        { label: "Home", href: "#home" },
        { label: "Projects & Shows", href: "#seasons" },
        { label: "Top Skills", href: "#skills" },
      ];
    }
    return items;
  }, [selectedProfile]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-100 no-print transition-all duration-500 ${
          isScrolled
            ? "py-3 bg-black/95 backdrop-blur-md border-b border-zinc-900 shadow-xl"
            : "py-5 bg-gradient-to-b from-black/80 to-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center space-x-10">
            {/* Netflix styled brand logo */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, "#home")}
              className="flex items-baseline select-none group"
            >
              <span className="font-sans font-black text-xl sm:text-2xl tracking-tighter text-red-600 uppercase group-hover:text-red-500 transition-colors filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                UMARFLIX
              </span>
              <span className="text-[9px] uppercase font-mono tracking-widest text-zinc-500 ml-1.5 hidden sm:inline">
                OFFICIAL
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`text-xs tracking-wide transition-colors duration-200 hover:text-zinc-300 font-sans ${
                      isActive ? "text-white font-bold" : "text-zinc-400 font-normal"
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Right Action Icons */}
          <div className="hidden md:flex items-center space-x-6 text-zinc-300 relative">
            {/* Search Container */}
            <div className="relative flex items-center">
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="hover:text-white transition-colors p-1 flex items-center justify-center focus:outline-hidden"
                title="Search catalog"
              >
                <Search size={18} />
              </button>
              <AnimatePresence>
                {isSearchOpen && (
                  <motion.input
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 180, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search projects, skills..."
                    className="ml-2 bg-zinc-900 border border-zinc-800 focus:border-red-650 rounded-md px-2.5 py-1 text-xs text-white placeholder-zinc-500 focus:outline-hidden focus:ring-1 focus:ring-red-650"
                    autoFocus
                  />
                )}
              </AnimatePresence>

              {/* Dynamic search results dropdown */}
              <AnimatePresence>
                {searchQuery.trim() && (searchResults.projects.length > 0 || searchResults.skills.length > 0) && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    className="absolute right-0 top-11 w-80 max-h-96 overflow-y-auto bg-[#0F0F10] border border-zinc-800 rounded-md shadow-2xl z-[300] p-4 text-left font-sans"
                  >
                    <div className="space-y-4">
                      {/* Projects Section */}
                      {searchResults.projects.length > 0 && (
                        <div>
                          <span className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase block mb-2 border-b border-zinc-850 pb-1">
                            Episodes & Shows
                          </span>
                          <div className="space-y-2">
                            {searchResults.projects.map((p) => (
                              <button
                                key={p.id}
                                onClick={() => handleProjectResultClick(p.id)}
                                className="w-full text-left p-2 rounded-md hover:bg-zinc-900 transition-colors block cursor-pointer group"
                              >
                                <div className="text-xs font-bold text-white group-hover:text-red-500 transition-colors">
                                  {p.title}
                                </div>
                                <div className="text-[10px] text-zinc-400 mt-0.5 line-clamp-1 font-light">
                                  {p.description}
                                </div>
                                <div className="flex flex-wrap gap-1 mt-1">
                                  {p.technologies.slice(0, 3).map((t) => (
                                    <span key={t} className="text-[8px] bg-zinc-800 text-zinc-300 px-1 py-0.5 rounded">
                                      {t}
                                    </span>
                                  ))}
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Skills Section */}
                      {searchResults.skills.length > 0 && (
                        <div>
                          <span className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase block mb-1.5 border-b border-zinc-850 pb-1">
                            Cast & Skills
                          </span>
                          <div className="grid grid-cols-2 gap-1.5">
                            {searchResults.skills.map((s) => (
                              <button
                                key={s.name}
                                onClick={handleSkillResultClick}
                                className="text-left py-1 px-2 rounded-md hover:bg-zinc-900 text-[11px] text-zinc-300 hover:text-white transition-colors block cursor-pointer"
                              >
                                {s.name}
                                <span className="text-[8px] text-zinc-500 block truncate font-light">
                                  {s.category}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Resume Premium Hub Button */}
            <button
              onClick={onPrintCV}
              className="flex items-center space-x-2 px-4 py-2 bg-red-650 hover:bg-red-700 text-white transition-all duration-200 text-xs font-semibold rounded-md shadow-md cursor-pointer"
            >
              <FileText size={13} />
              <span>Interactive Resume</span>
            </button>

            {/* Active Profile Dropdown */}
            {selectedProfile && (
              <div className="relative">
                <button
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="flex items-center space-x-2 group focus:outline-hidden"
                >
                  <div className={`w-8 h-8 rounded-md ${selectedProfile.bgClass} flex items-center justify-center font-bold text-xs shadow-md border border-white/20 hover:border-white transition-colors`}>
                    {selectedProfile.name.slice(0, 1)}
                  </div>
                  <span className="text-xs group-hover:text-white transition-colors max-w-[80px] truncate">
                    {selectedProfile.name}
                  </span>
                  <span className="text-[8px] transform group-hover:translate-y-0.5 transition-transform text-zinc-400">▼</span>
                </button>

                <AnimatePresence>
                  {isProfileDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-3 w-52 bg-black border border-zinc-800 rounded-md shadow-2xl py-2 z-50 text-left"
                    >
                      <div className="px-4 py-2 border-b border-zinc-800 text-xs text-zinc-400">
                        Active Profile
                      </div>
                      <div className="px-4 py-3 flex items-center space-x-3 hover:bg-zinc-900 transition-colors">
                        <div className={`w-8 h-8 rounded-md ${selectedProfile.bgClass} flex items-center justify-center text-xs font-bold text-black`}>
                          {selectedProfile.name.slice(0, 1)}
                        </div>
                        <div className="truncate">
                          <p className="text-xs font-bold text-white leading-none">{selectedProfile.name}</p>
                          <p className="text-[10px] text-[#00E676] mt-1 font-semibold">99% Match</p>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setIsProfileDropdownOpen(false);
                          onSwitchProfile();
                        }}
                        className="w-full text-left px-4 py-2.5 text-xs text-zinc-300 hover:text-white hover:bg-[#E50914] flex items-center space-x-2 transition-colors cursor-pointer"
                      >
                        <RefreshCw size={13} />
                        <span>Switch Profile</span>
                      </button>

                      <button
                        onClick={onPrintCV}
                        className="w-full text-left px-4 py-2.5 text-xs text-zinc-300 hover:text-white hover:bg-zinc-900 flex items-center space-x-2 transition-colors cursor-pointer"
                      >
                        <FileText size={13} />
                        <span>Interactive CV Hub</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center space-x-3 md:hidden">
            {selectedProfile && (
              <div
                onClick={onSwitchProfile}
                className={`w-7 h-7 rounded-sm ${selectedProfile.bgClass} flex items-center justify-center font-bold text-xs border border-white/20`}
                title="Switch Profile"
              >
                {selectedProfile.name.slice(0, 1)}
              </div>
            )}

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-[60px] bg-[#0F0F10] border-b border-zinc-900 p-6 z-40 shadow-2xl md:hidden no-print"
          >
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`text-sm tracking-wide py-2 border-b border-zinc-900 hover:text-white ${
                    activeSection === item.href.slice(1)
                      ? "text-red-500 font-bold"
                      : "text-zinc-400"
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4 flex flex-col space-y-3">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onPrintCV();
                  }}
                  className="flex items-center justify-center space-x-2 px-5 py-3 w-full bg-red-650 hover:bg-red-700 text-white font-semibold text-xs rounded-md"
                >
                  <FileText size={14} />
                  <span>Resume Hub</span>
                </button>

                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onSwitchProfile();
                  }}
                  className="flex items-center justify-center space-x-2 px-5 py-3 w-full border border-zinc-800 bg-zinc-900 text-zinc-300 font-medium text-xs rounded-md"
                >
                  <RefreshCw size={14} />
                  <span>Switch Profile</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
