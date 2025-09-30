import { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import MagneticButton from '@/components/MagneticButton';
import ParallaxText from '@/components/ParallaxText';

const Hero = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const { t } = useLanguage();
  const { elementRef, isVisible } = useScrollAnimation();

  const roles = [
    'Graphic Designer',
    'Motion Graphics Artist',
    'Colorist',
    'Livestream Engineer',
    'Web Developer'
  ];

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    
    const typeText = () => {
      const currentFullText = roles[currentRole];
      
      if (isTyping) {
        if (displayText.length < currentFullText.length) {
          setDisplayText(currentFullText.slice(0, displayText.length + 1));
          timeout = setTimeout(typeText, 100);
        } else {
          timeout = setTimeout(() => setIsTyping(false), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
          timeout = setTimeout(typeText, 50);
        } else {
          setCurrentRole((prev) => (prev + 1) % roles.length);
          setIsTyping(true);
        }
      }
    };

    timeout = setTimeout(typeText, 100);
    return () => clearTimeout(timeout);
  }, [currentRole, displayText, isTyping, roles]);

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      {/* Breathing Background */}
      <div className="absolute inset-0 breathing-bg"></div>
      
      {/* Floating geometric shapes */}
      <div className="absolute top-1/4 left-10 w-32 h-32 bg-primary/5 rounded-full parallax-float hidden lg:block"></div>
      <div className="absolute top-1/3 right-10 w-24 h-24 bg-secondary/5 rounded-full parallax-float hidden lg:block" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-1/4 left-1/4 w-16 h-16 bg-destructive/5 rounded-full parallax-float hidden lg:block" style={{ animationDelay: '4s' }}></div>
      <div className="absolute top-1/2 right-1/4 w-20 h-20 bg-accent/5 rotate-45 parallax-float hidden lg:block" style={{ animationDelay: '6s' }}></div>

      <div 
        ref={elementRef}
        className={`container mx-auto px-6 text-center relative z-10 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-4xl mx-auto slide-in-up">
          <div className="relative">
            <ParallaxText 
              text={`${t('hero.title')} Faustine Fransinci`}
              speed={0.3}
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-gradient bg-clip-text text-transparent animate-float"
            />
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 blur-3xl animate-pulse -z-10" style={{ animationDuration: '3s' }} />
          </div>
          
          <div className="text-2xl md:text-4xl lg:text-5xl text-muted-foreground mb-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            — <span className="text-primary typing-cursor">{displayText}</span>
          </div>
          
          <h2 className="text-xl md:text-2xl font-semibold text-muted-foreground mb-4 tracking-wide animate-fade-in" style={{ animationDelay: '0.4s' }}>
            {t('hero.subtitle')}
          </h2>
          
          {/* Global tagline */}
          <div className="text-lg md:text-xl text-muted-foreground/80 mb-8 font-medium max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: '0.6s' }}>
            Helping brands stand out worldwide through design & technology
          </div>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed">
            {t('hero.description')}
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16 animate-fade-in" style={{ animationDelay: '0.8s' }}>
            <MagneticButton 
              className="relative group text-xl px-12 py-6 rounded-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 transform hover:scale-110 transition-all duration-500 shadow-2xl hover:shadow-3xl hover:shadow-primary/30 font-bold uppercase tracking-wide overflow-hidden"
              strength={0.5}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span className="relative z-10">{t('hero.hire')}</span>
              <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-500 -z-10" />
            </MagneticButton>
            <MagneticButton 
              className="relative group text-xl px-12 py-6 rounded-full border-3 border-primary/50 hover:border-primary hover:bg-primary/20 transform hover:scale-110 transition-all duration-500 shadow-lg hover:shadow-2xl hover:shadow-primary/20 font-bold uppercase tracking-wide backdrop-blur-sm overflow-hidden"
              strength={0.4}
              onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span className="relative z-10">{t('hero.portfolio')}</span>
              <div className="absolute inset-0 bg-primary/10 scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full" />
            </MagneticButton>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-muted-foreground" />
        </div>

        {/* Advanced floating elements with glow effects */}
        <div className="absolute top-1/6 left-16 w-3 h-3 bg-primary rounded-full animate-pulse hidden lg:block" style={{ boxShadow: '0 0 10px hsl(var(--primary))' }}></div>
        <div className="absolute top-1/3 right-20 w-2 h-2 bg-secondary rounded-full animate-pulse hidden lg:block" style={{ animationDelay: '1s', boxShadow: '0 0 8px hsl(var(--secondary))' }}></div>
        <div className="absolute bottom-1/3 left-20 w-4 h-4 bg-destructive rounded-full animate-pulse hidden lg:block" style={{ animationDelay: '2s', boxShadow: '0 0 12px hsl(var(--destructive))' }}></div>
        <div className="absolute bottom-1/4 right-16 w-2 h-2 bg-accent rounded-full animate-pulse hidden lg:block" style={{ animationDelay: '3s', boxShadow: '0 0 8px hsl(var(--accent))' }}></div>
      </div>
    </section>
  );
};

export default Hero;