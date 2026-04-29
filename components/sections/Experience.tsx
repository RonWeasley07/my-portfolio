"use client";
import { motion } from "framer-motion";
import { Building2, Briefcase } from "lucide-react";
import { useLang } from "../../app/shared/LanguageProvider"; // Yo'lni tekshiring
import { translations } from "../data/translations"; // Yo'lni tekshiring

export default function Experience() {
  const { lang } = useLang();
  const t = translations[lang].experience;

  return (
    <section id="experience" className="py-24 px-6 bg-transparent">
      <div className="max-w-4xl mx-auto">

        {/* Sarlavha - Tarjima qilindi */}
        <div className="flex items-center gap-4 mb-16">
          <div className="p-3 rounded-2xl bg-indigo-600 text-white shadow-lg">
            <Briefcase size={28} />
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
            {t.title} <span className="text-indigo-600">{t.subtitle}</span>
          </h2>
        </div>

        <div className="flex flex-col gap-8">
          {/* t.items orqali tarjima qilingan massivni aylanamiz */}
          {t.items.map((exp, index) => (
            <motion.div
              key={lang + index} // Til o'zgarganda animatsiya qayta ishlashi uchun
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative p-8 rounded-[2rem] bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 transition-all duration-300 shadow-sm"
            >
              <div className="flex flex-col gap-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest">
                    {exp.year}
                  </span>
                  <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-sm font-bold">
                    <Building2 size={16} />
                    {exp.company}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-slate-50 group-hover:text-indigo-600 transition-colors">
                  {exp.title}
                </h3>

                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg font-medium">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}