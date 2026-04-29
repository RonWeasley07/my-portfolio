"use client";
import { motion } from "framer-motion";
import { Code2, Cpu, Globe, Layout } from "lucide-react";
// NISBIY YO'LLAR (Relative paths) - rasmga ko'ra eng xavfsiz yo'l
import { useLang } from "../../app/shared/LanguageProvider"; 
import { translations } from "../data/translations";

const SKILLS = [
  { name: "React / Next.js", level: 95, icon: <Layout size={20} /> },
  { name: "TypeScript", level: 90, icon: <Code2 size={20} /> },
  { name: "Tailwind CSS", level: 98, icon: <Globe size={20} /> },
  { name: "Node.js", level: 85, icon: <Cpu size={20} /> },
];

export default function About() {
  const { lang } = useLang();
  // Endi bu yerda xato chiqmaydi
  const t = translations[lang].about;

  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden bg-transparent">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            key={lang} 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-black mb-8 leading-tight text-slate-900 dark:text-white">
              {t.titlePart1} <span className="text-indigo-600">{t.titleAccent}</span> {t.titlePart2}
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg mb-6 leading-relaxed font-medium">
              {t.p1}
            </p>
            <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed font-medium">
              {t.p2}
            </p>
          </motion.div>

          <div className="space-y-6">
            {SKILLS.map((skill, index) => (
              <div key={index} className="group">
                <div className="flex justify-between mb-2">
                  <span className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-200">
                    <span className="text-indigo-600">{skill.icon}</span>
                    {skill.name}
                  </span>
                  <span className="text-slate-500 font-black text-sm">{skill.level}%</span>
                </div>
                <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="h-full bg-indigo-600 rounded-full shadow-[0_0_10px_rgba(79,70,229,0.3)]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}