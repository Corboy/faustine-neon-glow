import React, { createContext, useContext, useState, useEffect } from 'react';

interface LanguageContextType {
  language: 'en' | 'sw';
  setLanguage: (lang: 'en' | 'sw') => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Header
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.portfolio': 'Portfolio',
    'nav.contact': 'Contact',
    'nav.testimonials': 'Testimonials',
    
    // Hero
    'hero.title': "Hi, I'm Faustine Fransinci —",
    'hero.subtitle': 'Faustine Fransinci | Creative Professional',
    'hero.description': 'Transforming ideas into stunning visual experiences through innovative design, motion graphics, and web development.',
    'hero.hire': 'Hire Me',
    'hero.portfolio': 'See Portfolio',
    
    // About
    'about.title': 'About Me',
    'about.description': 'Creative professional specializing in graphic design, motion graphics, Rec709 color grading, livestream setup, and web development. With years of experience in the creative industry, I bring ideas to life through innovative visual solutions.',
    
    // Services
    'services.title': 'Services & Pricing',
    'services.logo': 'Logo Design',
    'services.animation': 'Logo Animation',
    'services.grading': 'Color Grading',
    'services.livestream': 'Livestreaming',
    'services.web': 'Website Development',
    'services.hosting': 'Hosting & Email',
    'services.poster': 'Poster Design',
    
    // Portfolio
    'portfolio.title': 'Featured Work',
    'portfolio.viewAll': 'View All Projects',
    
    // Testimonials
    'testimonials.title': 'What Clients Say',
    
    // Contact
    'contact.title': 'Start Your Project Today',
    'contact.description': "Ready to bring your vision to life? Let's discuss your project and create something amazing together.",
    'contact.name': 'Your Name',
    'contact.email': 'Email Address',
    'contact.message': 'Project Details',
    'contact.send': 'Send Message',
    'contact.phone': 'Call Me',
    'contact.whatsapp': 'WhatsApp',
    
    // Footer
    'footer.rights': 'All rights reserved.',
    'footer.company': 'Khaki Media Pro'
  },
  sw: {
    // Header
    'nav.about': 'Kuhusu',
    'nav.services': 'Huduma',
    'nav.portfolio': 'Kazi',
    'nav.contact': 'Mawasiliano',
    'nav.testimonials': 'Maoni',
    
    // Hero
    'hero.title': "Hujambo, Mimi ni Faustine Fransinci —",
    'hero.subtitle': 'Faustine Fransinci | Mtaalamu wa Ubunifu',
    'hero.description': 'Kubadilisha mawazo kuwa uzoefu wa kuona kupendeza kupitia muundo wa ubunifu, graphics za mwendo, na ukuzaji wa tovuti.',
    'hero.hire': 'Niajiri',
    'hero.portfolio': 'Ona Kazi',
    
    // About
    'about.title': 'Kuhusu Mimi',
    'about.description': 'Mtaalamu wa ubunifu anayefanya kazi ya muundo wa picha, graphics za mwendo, uongezaji rangi wa Rec709, kuandaa mtiririko wa moja kwa moja, na ukuzaji wa tovuti. Kwa miaka ya uzoefu katika tasnia ya ubunifu, ninaleta mawazo maishani kupitia suluhu za kuona za ubunifu.',
    
    // Services
    'services.title': 'Huduma na Bei',
    'services.logo': 'Muundo wa Nembo',
    'services.animation': 'Uhuishaji wa Nembo',
    'services.grading': 'Uongezaji Rangi',
    'services.livestream': 'Mtiririko wa Moja kwa Moja',
    'services.web': 'Ukuzaji wa Tovuti',
    'services.hosting': 'Upangishaji na Barua pepe',
    'services.poster': 'Muundo wa Poster',
    
    // Portfolio
    'portfolio.title': 'Kazi Kuu',
    'portfolio.viewAll': 'Ona Miradi Yote',
    
    // Testimonials
    'testimonials.title': 'Maoni ya Wateja',
    
    // Contact
    'contact.title': 'Anza Mradi Wako Leo',
    'contact.description': 'Uko tayari kulihuisha maono yako? Hebu tujadili mradi wako na kuunda kitu cha ajabu pamoja.',
    'contact.name': 'Jina Lako',
    'contact.email': 'Anuani ya Barua pepe',
    'contact.message': 'Maelezo ya Mradi',
    'contact.send': 'Tuma Ujumbe',
    'contact.phone': 'Nipigie',
    'contact.whatsapp': 'WhatsApp',
    
    // Footer
    'footer.rights': 'Haki zote zimehifadhiwa.',
    'footer.company': 'Khaki Media Pro'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<'en' | 'sw'>('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as 'en' | 'sw';
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
  }, []);

  const handleSetLanguage = (lang: 'en' | 'sw') => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};