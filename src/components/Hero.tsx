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
    <section className="min-h-screen flex items-center justify-center pt-20">
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
            Hi, I'm{' '}
            <span className="text-gradient">Faustine Fransinci</span>
            <br />
            <span className="text-2xl md:text-4xl text-muted-foreground">
              — <span className="text-primary typing-cursor">{displayText}</span>
            </span>
          </h1>
          
          <h2 className="text-lg md:text-xl font-semibold text-muted-foreground mb-6">
            Faustine Fransinci | Creative Professional
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Creative professional specializing in graphic design, motion graphics, 
            color grading, livestream engineering, and web development. 
            Bringing your vision to life with cutting-edge creativity.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#contact"
              className="btn-primary inline-block"
            >
              Hire Me
            </a>
            <a
              href="#portfolio"
              className="btn-secondary inline-block"
            >
              See Portfolio
            </a>
          </div>
        </div>

        {/* Floating elements */}
        <div className="absolute top-1/2 left-10 w-20 h-20 bg-primary/10 rounded-full animate-pulse hidden lg:block"></div>
        <div className="absolute top-1/3 right-10 w-16 h-16 bg-secondary/10 rounded-full animate-pulse hidden lg:block" style={{ animationDelay: '1s' }}></div>
      </div>
    </section>
  );
};

export default Hero;