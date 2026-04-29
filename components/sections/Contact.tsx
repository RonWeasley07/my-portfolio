"use client";
import { motion } from "framer-motion";
import { Mail, MessageSquare, Send, Camera, Phone } from "lucide-react"; // Phone qo'shildi
import { useLang } from "../../app/shared/LanguageProvider"; 
import { translations } from "../data/translations";

export default function Contact() {
  const { lang } = useLang();
  const t = translations[lang].contact;

  const contactData = [
    {
      icon: <Mail className="w-6 h-6 md:w-8 md:h-8" />,
      title: t.email,
      value: "rasulbekabdullayev0717@gmail.com",
      link: "mailto:rasulbekabdullayev0717@gmail.com",
      color: "bg-blue-500/10 text-blue-500",
    },
    {
      icon: <MessageSquare className="w-6 h-6 md:w-8 md:h-8" />,
      title: t.telegram,
      value: "@rasulbek_bu",
      link: "https://t.me/rasulbek_bu",
      color: "bg-sky-500/10 text-sky-500",
    },
    {
      icon: <Camera className="w-6 h-6 md:w-8 md:h-8" />,
      title: t.instagram,
      value: "@rasulbek_abdullayev0717",
      link: "https://instagram.com/rasulbek_abdullayev0717",
      color: "bg-pink-500/10 text-pink-500",
    },
    {
      // WhatsApp o'rniga Telefon qo'ng'irog'i
      icon: <Phone className="w-6 h-6 md:w-8 md:h-8" />, 
      title: lang === 'uz' ? "Telefon" : lang === 'ru' ? "Телефон" : "Phone", // Tarjima faylida bo'lmasa shu yerda to'g'rilandi
      value: "+998 93 283 88 50",
      link: "tel:+998932838850",
      color: "bg-green-500/10 text-green-500",
    },
  ];

  return (
    <section id="contact" className="py-20 px-4 md:px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-4 dark:text-white">
            {t.title} <span className="text-indigo-600">{t.subtitle}</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-sm md:text-base">
            {t.desc}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-6">
          {contactData.map((item, index) => (
            <motion.a
              key={index}
              href={item.link}
              target={item.link.startsWith('tel') || item.link.startsWith('mailto') ? "_self" : "_blank"}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="flex items-center p-4 md:p-6 rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 transition-all shadow-sm"
            >
              <div className={`p-3 md:p-4 rounded-xl mr-4 md:mr-6 ${item.color}`}>
                {item.icon}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs md:text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">
                  {item.title}
                </p>
                <p className="text-sm md:text-xl font-black text-slate-900 dark:text-white truncate">
                  {item.value}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}