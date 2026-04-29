"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Home, User, Briefcase, Mail } from "lucide-react";
import { useLang } from "../../app/shared/LanguageProvider";
import { translations } from "../data/translations";
import { ThemeToggle } from "../../app/shared/ThemeToggle";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, setLang } = useLang();
  const t = translations[lang].nav;

  const navLinks = [
    { name: t.home, href: "#home", icon: <Home size={18} /> },
    { name: t.about, href: "#about", icon: <User size={18} /> },
    { name: t.projects, href: "#projects", icon: <Briefcase size={18} /> },
    { name: t.contact, href: "#contact", icon: <Mail size={18} /> },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetId = href.replace("#", "");
    const elem = document.getElementById(targetId);
    elem?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-5 left-0 right-0 z-[100] px-6">
      <div className="flex justify-end md:justify-center items-center max-w-5xl mx-auto">
        
        {/* 1. DESKTOP MENU - Markazda */}
        <div className="hidden md:flex items-center gap-1 bg-white/10 dark:bg-black/20 backdrop-blur-xl border border-white/20 dark:border-white/10 p-1.5 rounded-2xl shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScroll(e, link.href)}
              className="px-4 py-2 rounded-xl text-sm font-bold text-slate-800 dark:text-white/90 hover:bg-white/10 transition-all"
            >
              {link.name}
            </a>
          ))}
          <div className="w-[1px] h-5 bg-white/20 mx-2" />
          <ThemeToggle />
          <div className="flex bg-black/10 dark:bg-white/5 rounded-lg p-1 gap-1 ml-1">
            {["uz", "en", "ru"].map((l) => (
              <button
                key={l}
                onClick={() => setLang(l as any)}
                className={`px-2 py-1 text-[10px] font-black rounded-md transition-all ${
                  lang === l ? "bg-white text-indigo-600 shadow-sm" : "text-white/50 hover:text-white"
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* 2. MOBILE HAMBURGER - Ixchamroq va O'ngda */}
        <div className="md:hidden relative">
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.9 }}
            className="w-11 h-11 flex items-center justify-center rounded-xl 
                       bg-white/10 dark:bg-black/30 backdrop-blur-xl
                       border border-white/20 dark:border-white/10
                       shadow-lg text-slate-900 dark:text-white z-[101]"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </motion.button>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 8 }}
                className="absolute top-14 right-0 w-64 
                           bg-white/40 dark:bg-black/60 
                           backdrop-blur-[25px] -webkit-backdrop-blur-[25px]
                           border border-white/30 dark:border-white/10
                           rounded-[2rem] p-4 shadow-2xl overflow-hidden"
              >
                <div className="flex flex-col gap-1.5">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => handleScroll(e, link.href)}
                      className="flex items-center gap-3 p-3.5 rounded-2xl text-slate-900 dark:text-white font-bold hover:bg-white/10 transition-all text-sm"
                    >
                      <div className="text-indigo-500">{link.icon}</div>
                      {link.name}
                    </a>
                  ))}
                  
                  <div className="h-[1px] bg-white/10 my-1.5" />
                  
                  <div className="flex items-center justify-between px-2">
                    <ThemeToggle />
                    <div className="flex bg-black/20 rounded-lg p-1 gap-1">
                      {["uz", "en", "ru"].map((l) => (
                        <button
                          key={l}
                          onClick={() => { setLang(l as any); setIsOpen(false); }}
                          className={`px-2 py-1 text-[9px] font-black rounded-md ${
                            lang === l ? "bg-white text-indigo-600" : "text-white/40"
                          }`}
                        >
                          {l.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </nav>
  );
}