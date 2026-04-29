export type TranslationType = {
  nav: {
    home: string;
    about: string;
    projects: string;
    contact: string;
  };
  hero: {
    badge: string;
    title: string;
    btn1: string;
    btn2: string;
  };
  about: {
    titlePart1: string;
    titleAccent: string;
    titlePart2: string;
    p1: string;
    p2: string;
  };
  experience: {
    title: string;
    subtitle: string;
    items: {
      year: string;
      title: string;
      company: string;
      description: string;
    }[];
  };
  projects: {
    title: string;
    preview: string;
    demo: string;
    code: string;
    items: {
      title: string;
      description: string;
      tags: string[];
    }[];
  };
  contact: {
    title: string;
    subtitle: string;
    desc: string;
    email: string;
    telegram: string;
    instagram: string;
    whatsapp: string;
    btn: string;
  };
  footer: {
    desc: string;
    copy: string;
    dev: string;
  };
};

export const translations: Record<string, TranslationType> = {
  uz: {
    nav: {
      home: "Asosiy",
      about: "Men haqimda",
      projects: "Loyihalar",
      contact: "Aloqa"
    },
    hero: {
      badge: "FRONTEND DEVELOPER",
      title: "Murakkab g'oyalarni nafis raqamli tajribalarga aylantiraman. React va Next.js ekotizimida sifatli veb-ilovalarni yaratuvchi muhandis.",
      btn1: "Loyihalarni ko'rish",
      btn2: "Bog'lanish"
    },
    about: {
      titlePart1: "Murakkablikni",
      titleAccent: "oddiylikka",
      titlePart2: "aylantiraman",
      p1: "Mening ismim Rasulbek, va men 2 yildan ortiq tajribaga ega frontend muhandisiman. Foydalanuvchilar uchun nafaqat chiroyli, balki tez va qulay interfeyslar yaratishga e'tibor qarataman.",
      p2: "Har bir loyihada kod sifati va UI/UX qoidalariga qat'iy amal qilaman. Yangi texnologiyalarni o'rganish va ularni real loyihalarda qo'llash mening asosiy qiziqishimdir."
    },
    experience: {
      title: "Ish",
      subtitle: "Tajribasi",
      items: [
        {
          year: "2024 — Hozir",
          title: "Senior Frontend Developer",
          company: "Tech Solutions",
          description: "Katta hajmdagi CRM tizimlarini arxitekturasini loyihalash va jamoani texnik boshqarish. Performance optimizatsiyasini 40% ga oshirish."
        },
        {
          year: "2022 — 2024",
          title: "Middle Web Developer",
          company: "Digital Agency",
          description: "Murakkab e-commerce platformalarini noldan yaratish. To'lov tizimlari va tashqi API'lar bilan integratsiya qilish."
        },
        {
          year: "2021 — 2022",
          title: "Junior Developer",
          company: "Startup Hub",
          description: "Figma dizaynlarni piksellarigacha aniq kodga o'tkazish (Pixel Perfect) va UI komponentlar kutubxonasini yaratish."
        }
      ]
    },
    projects: {
      title: "Saralangan Loyihalar",
      preview: "Loyiha ko'rinishi",
      demo: "Demoni ko'rish",
      code: "Kod",
      items: [
        {
          title: "E-Commerce App",
          description: "Zamonaviy do'kon platformasi. Next.js va Tailwind CSS yordamida yaratilgan.",
          tags: ["Next.js", "Tailwind", "Stripe"]
        },
        {
          title: "AI Dashboard",
          description: "Sun'iy intellekt ma'lumotlarini tahlil qiluvchi admin panel.",
          tags: ["React", "Chart.js", "Firebase"]
        }
      ]
    },
    contact: {
      title: "Loyihangiz bormi?",
      subtitle: "Gaplashamiz!",
      desc: "Hozirda yangi loyihalar uchun ochiqman. Savollaringiz bo'lsa yoki shunchaki salom bermoqchi bo'lsangiz, istalgan platforma orqali yozing!",
      email: "Elektron pochta",
      telegram: "Telegram",
      instagram: "Instagram",
      whatsapp: "WhatsApp",
      btn: "Xabar yuborish"
    },
    footer: {
      desc: "Murakkab g'oyalarni nafis raqamli tajribalarga aylantiruvchi muhandis.",
      copy: "Barcha huquqlar himoyalangan.",
      dev: "O'zbekistonda ishlab chiqilgan 🇺🇿"
    }
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      projects: "Work",
      contact: "Contact"
    },
    hero: {
      badge: "FRONTEND DEVELOPER",
      title: "I transform complex ideas into elegant digital experiences. Engineer creating high-quality web applications in the React ecosystem.",
      btn1: "See Projects",
      btn2: "Let's Talk"
    },
    about: {
      titlePart1: "Turning",
      titleAccent: "complexity",
      titlePart2: "into simplicity",
      p1: "My name is Rasulbek, and I am a frontend engineer with over 2 years of experience. I focus on creating interfaces that are not only beautiful but also fast.",
      p2: "In every project, I strictly follow code quality and UI/UX principles. My main interest is learning new technologies and applying them."
    },
    experience: {
      title: "Work",
      subtitle: "Experience",
      items: [
        {
          year: "2024 — Present",
          title: "Senior Frontend Developer",
          company: "Tech Solutions",
          description: "Architecting large-scale CRM systems and technical team leadership. Increasing performance optimization by 40%."
        },
        {
          year: "2022 — 2024",
          title: "Middle Web Developer",
          company: "Digital Agency",
          description: "Building complex e-commerce platforms from scratch. Integrating payment systems and external APIs."
        },
        {
          year: "2021 — 2022",
          title: "Junior Developer",
          company: "Startup Hub",
          description: "Converting Figma designs to pixel-perfect code and creating UI component libraries."
        }
      ]
    },
    projects: {
      title: "Featured Projects",
      preview: "Project Preview",
      demo: "Live Demo",
      code: "Source Code",
      items: [
        {
          title: "E-Commerce App",
          description: "Modern store platform built with Next.js and Tailwind CSS.",
          tags: ["Next.js", "Tailwind", "Stripe"]
        },
        {
          title: "AI Dashboard",
          description: "Admin panel for artificial intelligence data analysis.",
          tags: ["React", "Chart.js", "Firebase"]
        }
      ]
    },
    contact: {
      title: "Have a project?",
      subtitle: "Let's talk!",
      desc: "I am currently open to new projects. If you have questions or just want to say hi, feel free to reach out on any platform!",
      email: "Email Address",
      telegram: "Telegram",
      instagram: "Instagram",
      whatsapp: "WhatsApp",
      btn: "Send Message"
    },
    footer: {
      desc: "Engineer transforming complex ideas into elegant digital experiences.",
      copy: "All rights reserved.",
      dev: "Developed in Uzbekistan 🇺🇿"
    }
  },
  ru: {
    nav: {
      home: "Главная",
      about: "Обо мне",
      projects: "Работы",
      contact: "Контакт"
    },
    hero: {
      badge: "FRONTEND РАЗРАБОТЧИК",
      title: "Превращаю сложные идеи в элегантный цифровой опыт. Создаю качественные веб-приложения на React и Next.js.",
      btn1: "Проекты",
      btn2: "Связаться"
    },
    about: {
      titlePart1: "Превращаю",
      titleAccent: "сложность",
      titlePart2: "в простоту",
      p1: "Меня зовут Расулбек, я frontend-инженер с более чем 2-летним опытом. Я создаю не только красивые, но и быстрые интерфейсы.",
      p2: "В каждом проекте я строго следую качеству кода и принципам UI/UX. Мой главный интерес — изучение новых технологий."
    },
    experience: {
      title: "Опыт",
      subtitle: "Работы",
      items: [
        {
          year: "2024 — Сейчас",
          title: "Senior Frontend Developer",
          company: "Tech Solutions",
          description: "Проектирование архитектуры крупных CRM-систем и техническое руководство командой. Оптимизация производительности на 40%."
        },
        {
          year: "2022 — 2024",
          title: "Middle Web Developer",
          company: "Digital Agency",
          description: "Создание сложных платформ электронной коммерции с нуля. Интеграция платежных систем и внешних API."
        },
        {
          year: "2021 — 2022",
          title: "Junior Developer",
          company: "Startup Hub",
          description: "Перенос дизайна Figma в пиксельно точный код и создание библиотек компонентов UI."
        }
      ]
    },
    projects: {
      title: "Избранные Проекты",
      preview: "Предпросмотр",
      demo: "Демо",
      code: "Исходный код",
      items: [
        {
          title: "E-Commerce App",
          description: "Современная платформа для магазинов. Создана на Next.js и Tailwind CSS.",
          tags: ["Next.js", "Tailwind", "Stripe"]
        },
        {
          title: "AI Dashboard",
          description: "Панель администратора для анализа данных ИИ.",
          tags: ["React", "Chart.js", "Firebase"]
        }
      ]
    },
    contact: {
      title: "Есть проект?",
      subtitle: "Обсудим!",
      desc: "Я открыт для новых проектов. Если у вас есть вопросы или вы просто хотите поздороваться, пишите на любой платформе!",
      email: "Электронная почта",
      telegram: "Telegram",
      instagram: "Instagram",
      whatsapp: "WhatsApp",
      btn: "Отправить сообщение"
    },
    footer: {
      desc: "Инженер, превращающий сложные идеи в элегантный цифровой опыт.",
      copy: "Все права защищены.",
      dev: "Разработано в Узбекистане 🇺🇿"
    }
  }
};