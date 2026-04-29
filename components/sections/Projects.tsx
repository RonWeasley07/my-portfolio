"use client";
import { motion } from "framer-motion";
import { ExternalLink, Code2 } from "lucide-react";
import { useLang } from "../../app/shared/LanguageProvider";
import { translations } from "../data/translations";

export default function Projects() {
  const { lang } = useLang();
  const t = translations[lang].projects;

  const projects = [
    {
      title: "Fitness App",
      desc: lang === "uz" 
            ? "Zamonaviy fitness platformasi." 
            : lang === "ru" 
            ? "Современная фитнес-платформа." 
            : "Modern fitness platform.",
      tags: ["HTML and CSS", "JavaScript"],
      image: "/fitnes.png",
      demo: "https://rasulbek-fitnes.netlify.app",
      code: "https://github.com/RonWeasley07"
    },
    {
      title: "VPN Page",
      desc: lang === "uz" 
            ? "Bepul VPN xohlovchilar uchun platforma" 
            : lang === "ru" 
            ? "Платформа для тех, кто ищет бесплатный VPN." 
            : "Free VPN platform for those who want it.",
      tags: ["HTML and CSS", "JavaScript"],
      image: "/vpn.png",
      demo: "https://rasulbek-vpn.netlify.app",
      code: "https://github.com/RonWeasley07"
    }
  ];

  // Tugma matnlari uchun yordamchi funksiya
  const getBtnText = (type: 'demo' | 'code') => {
    if (type === 'demo') {
      if (lang === 'uz') return "Demoni ko'rish";
      if (lang === 'ru') return "Посмотреть демо";
      return "View Demo";
    } else {
      if (lang === 'uz') return "Kod";
      if (lang === 'ru') return "Код";
      return "Code";
    }
  };

  return (
    <section id="projects" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Sarlavha qismi - "Saralangan" so'zi oq rangda */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black mb-4 text-slate-900 dark:text-white"
          >
            {lang === 'uz' ? 'Saralangan' : lang === 'ru' ? 'Избранные' : 'Featured'}{" "}
            <span className="text-indigo-600">
              {lang === 'uz' ? 'Loyihalar' : lang === 'ru' ? 'Проекты' : 'Projects'}
            </span>
          </motion.h2>
          <div className="h-1.5 w-20 bg-indigo-600 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-white/5 dark:bg-slate-900/40 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-[2.5rem] overflow-hidden hover:border-indigo-500/50 transition-all shadow-lg hover:shadow-indigo-500/10"
            >
              {/* RASM QISMI */}
              <div className="relative h-64 md:h-72 overflow-hidden border-b border-slate-200 dark:border-white/5">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-90"
                />
                <div className="absolute inset-0 bg-indigo-900/5 group-hover:bg-transparent transition-all duration-500" />
              </div>

              {/* MATN QISMI */}
              <div className="p-8 md:p-10">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-black rounded-lg uppercase tracking-widest border border-indigo-500/20">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-2xl font-black mb-3 text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed font-medium line-clamp-2">
                  {project.desc}
                </p>
                
                {/* Tugmalar */}
                <div className="flex items-center justify-between pt-6 border-t border-slate-200 dark:border-white/5">
                  <a 
                    href={project.demo} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-400 transition-all"
                  >
                    <ExternalLink size={18} />
                    <span>{getBtnText('demo')}</span>
                  </a>

                  <a 
                    href={project.code} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white transition-all"
                  >
                    <Code2 size={18} />
                    <span>{getBtnText('code')}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-600/5 blur-[120px] rounded-full -z-10" />
    </section>
  );
}