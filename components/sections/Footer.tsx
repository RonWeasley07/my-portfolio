"use client";
import React from 'react';
import { useLang } from "../../app/shared/LanguageProvider"; // Yo'lni tekshiring
import { translations } from "../data/translations"; // Yo'lni tekshiring

export default function Footer() {
  const { lang } = useLang();
  const t = translations[lang];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const socials = [
    { 
      name: "Github", 
      href: "https://github.com/RonWeasley07", 
      svg: <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    },
    { 
      name: "Linkedin", 
      href: "https://linkedin.com/in/rasulbek", 
      svg: <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1-2 2 2 2 0 0 1 2-2z" />
    },
    { 
      name: "Instagram", 
      href: "https://instagram.com/rasulbek_abdullayev0717", 
      svg: <>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </>
    },
  ];

  return (
    <footer className="relative mt-20 transition-colors">
      {/* Yupqa gradient chiziq */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-800 to-transparent" />

      <div className="py-14 bg-white dark:bg-[#020617]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            
            {/* Logo va tavsif */}
            <div className="flex flex-col items-center md:items-start space-y-3">
              <span className="text-4xl font-black italic tracking-tighter text-slate-900 dark:text-white">
                Rasulbek <span className="text-indigo-600">Dev</span>
              </span>
              <p className="text-slate-500 dark:text-slate-400 text-base font-medium">
                © {new Date().getFullYear()} {t.footer.copy}
              </p>
            </div>

            {/* Navigatsiya - Tarjima qilingan */}
            <nav className="flex flex-wrap justify-center gap-x-12 gap-y-4 text-[18px] font-bold text-slate-700 dark:text-slate-300">
              <a href="#about" onClick={(e) => scrollToSection(e, "about")} className="hover:text-indigo-600 dark:hover:text-white transition-colors">
                {t.nav.about}
              </a>
              <a href="#projects" onClick={(e) => scrollToSection(e, "projects")} className="hover:text-indigo-600 dark:hover:text-white transition-colors">
                {t.nav.projects}
              </a>
              <a href="#contact" onClick={(e) => scrollToSection(e, "contact")} className="hover:text-indigo-600 dark:hover:text-white transition-colors">
                {t.nav.contact}
              </a>
            </nav>

            {/* Ijtimoiy tarmoqlar */}
            <div className="flex items-center gap-5">
              {socials.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-indigo-600 hover:text-white transition-all shadow-sm hover:-translate-y-1"
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {social.svg}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Pastki qismdagi qo'shimcha matn (Dev info) */}
          <div className="mt-12 pt-8 border-t border-slate-100 dark:border-slate-900/50 text-center">
            <p className="text-[12px] text-slate-400 dark:text-slate-500 uppercase tracking-[0.3em] font-black">
              {t.footer.dev}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}