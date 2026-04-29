"use client";
import { motion } from "framer-motion";
import { useLang } from "../../app/shared/LanguageProvider"; 
import { translations } from "../data/translations"; 

export default function Hero() {
  const { lang } = useLang();
  const t = translations[lang].hero;

  const name = "Rasulbek";
  // Har bir harf uchun animatsiya varianti
  const letterVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center py-20 px-6 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/20 blur-[120px] rounded-full -z-10" />

      <div className="max-w-4xl w-full text-center mx-auto relative z-10">
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="inline-block text-indigo-500 font-bold tracking-[0.25em] uppercase text-xs mb-6 px-4 py-1.5 bg-indigo-500/10 rounded-full border border-indigo-500/20"
        >
          {t.badge}
        </motion.span>

        <h1 className="text-5xl md:text-8xl font-black mb-8 leading-tight tracking-tight text-slate-900 dark:text-white">
          <motion.span
            initial="initial"
            animate="animate"
            transition={{ staggerChildren: 0.1 }} // Harflar orasidagi kechikish (0.1 soniya)
          >
            {name.split("").map((char, index) => (
              <motion.span key={index} variants={letterVariants}>
                {char}
              </motion.span>
            ))}
          </motion.span>
          <span className="text-indigo-600"> Dev</span>
        </h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }} // Ism yozilib bo'lgandan keyin chiqadi
          className="text-slate-500 dark:text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-medium"
        >
          {t.title}
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <button 
            onClick={() => scrollToSection("projects")}
            className="h-14 px-10 bg-indigo-600 text-white rounded-full font-bold hover:bg-indigo-700 hover:scale-105 transition-all shadow-xl shadow-indigo-500/25 min-w-[200px]"
          >
            {t.btn1}
          </button>
          
          <button 
            onClick={() => scrollToSection("contact")}
            className="h-14 px-10 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-full font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-all min-w-[200px]"
          >
            {t.btn2}
          </button>
        </motion.div>
      </div>
    </section>
  );
}