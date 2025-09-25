import { useState, useEffect } from 'react';

const Hero = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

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

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto slide-in-up">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Hi, I'm{' '}
            <span className="text-gradient bg-clip-text text-transparent">Faustine Fransinci</span>
            <br />
            <span className="text-2xl md:text-4xl lg:text-5xl text-muted-foreground">
              — <span className="text-primary typing-cursor">{displayText}</span>
            </span>
          </h1>
          
          <h2 className="text-xl md:text-2xl font-semibold text-muted-foreground mb-8 tracking-wide">
            Faustine Fransinci | Creative Professional
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed">
            Creative professional specializing in graphic design, motion graphics, 
            color grading, livestream engineering, and web development. 
            Bringing your vision to life with cutting-edge creativity and innovation.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="#contact"
              className="btn-primary inline-block transform hover:scale-110 hover:shadow-[var(--shadow-red-glow)] transition-all duration-300"
            >
              Hire Me
            </a>
            <a
              href="#portfolio"
              className="btn-secondary inline-block transform hover:scale-110 transition-all duration-300"
            >
              See Portfolio
            </a>
          </div>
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