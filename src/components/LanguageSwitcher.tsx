import { Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const LanguageSwitcher = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center space-x-2">
      <Globe className="w-4 h-4 text-muted-foreground" />
      <div className="flex bg-card/50 rounded-full p-1">
        <button
          onClick={() => setLanguage('en')}
          className={`px-3 py-1 text-sm rounded-full transition-all duration-200 ${
            language === 'en'
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          EN
        </button>
        <button
          onClick={() => setLanguage('sw')}
          className={`px-3 py-1 text-sm rounded-full transition-all duration-200 ${
            language === 'sw'
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          SW
        </button>
      </div>
    </div>
  );
};

export default LanguageSwitcher;