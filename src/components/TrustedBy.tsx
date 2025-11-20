import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Award, Shield, Star, Globe, Building2, Landmark, Package, Radio, Smartphone, Palette, Monitor } from 'lucide-react';
import { useEffect, useState } from 'react';
import khakiLogo from '@/assets/khaki-logo.png';
import InteractiveCard from './InteractiveCard';

const TrustedBy = () => {
  const { elementRef, isVisible } = useScrollAnimation();
  const [currentSlide, setCurrentSlide] = useState(0);

  const clients = [
    { name: "Khaki Media Pro Studio", logo: khakiLogo, isImage: true },
    { name: "TechCorp International", icon: Building2 },
    { name: "Safari Bank", icon: Landmark },
    { name: "Zanzibar Spice Co.", icon: Package },
    { name: "East Africa Media", icon: Radio },
    { name: "Digital Solutions Ltd", icon: Monitor },
    { name: "Creative Agency Pro", icon: Palette }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % Math.ceil(clients.length / 3));
    }, 4000);
    return () => clearInterval(interval);
  }, [clients.length]);

  const achievements = [
    {
      icon: <Award className="w-6 h-6" />,
      title: "Design Awards",
      description: "Winner of African Creative Awards 2023"
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "5-Star Rating",
      description: "Average client satisfaction across 50+ projects"
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "International Reach",
      description: "Projects delivered across 15+ countries"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Certified Professional",
      description: "Adobe Certified Expert & Google Partner"
    }
  ];

  return (
    <section id="trusted-by" className="py-20 relative overflow-hidden">
      <div 
        ref={elementRef}
        className={`container mx-auto px-6 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        {/* Trusted By Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Trusted <span className="text-gradient">Worldwide</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Working with leading brands and organizations across Africa and beyond
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4"></div>
        </div>

        {/* Client Logos Carousel */}
        <div className="relative mb-20 overflow-hidden">
          <div 
            className="flex transition-transform duration-700 ease-in-out gap-8"
            style={{ 
              transform: `translateX(-${currentSlide * 100}%)`,
            }}
          >
            {clients.map((client, index) => (
              <div
                key={index}
                className="min-w-[calc(50%-1rem)] md:min-w-[calc(33.333%-1.5rem)] lg:min-w-[calc(16.666%-1.75rem)] flex-shrink-0"
              >
                <InteractiveCard
                  className={`group cursor-pointer transition-all duration-500 ${
                    isVisible ? 'animate-fade-in' : ''
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="card-spotify p-6 text-center h-full">
                    {client.isImage ? (
                      <div className="w-20 h-20 mx-auto mb-3 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <img 
                          src={client.logo} 
                          alt={client.name}
                          className="w-full h-full object-contain filter brightness-0 invert group-hover:brightness-100 group-hover:invert-0 transition-all duration-300"
                        />
                      </div>
                    ) : client.icon ? (
                      <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <client.icon className="w-8 h-8 text-white" />
                      </div>
                    ) : null}
                    <div className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                      {client.name}
                    </div>
                  </div>
                </InteractiveCard>
              </div>
            ))}
          </div>
          
          {/* Carousel Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: Math.ceil(clients.length / 3) }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  currentSlide === index 
                    ? 'bg-primary w-8' 
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Achievements & Certifications */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className={`card-spotify text-center hover:scale-105 hover:shadow-lg hover:shadow-primary/20 transition-all duration-500 ${
                isVisible ? 'animate-fade-in' : ''
              }`}
              style={{ animationDelay: `${(index + 6) * 100}ms` }}
            >
              <div className="text-primary mb-4 flex justify-center">
                {achievement.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2">{achievement.title}</h3>
              <p className="text-sm text-muted-foreground">{achievement.description}</p>
            </div>
          ))}
        </div>

        {/* Background decoration */}
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-accent/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>
    </section>
  );
};

export default TrustedBy;