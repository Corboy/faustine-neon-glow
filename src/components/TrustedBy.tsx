import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Award, Shield, Star, Globe } from 'lucide-react';

const TrustedBy = () => {
  const { elementRef, isVisible } = useScrollAnimation();

  const clients = [
    { name: "TechCorp International", logo: "TC" },
    { name: "Safari Bank", logo: "SB" },
    { name: "Zanzibar Spice Co.", logo: "ZS" },
    { name: "East Africa Media", logo: "EA" },
    { name: "Digital Solutions Ltd", logo: "DS" },
    { name: "Creative Agency Pro", logo: "CA" }
  ];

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

        {/* Client Logos */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-20">
          {clients.map((client, index) => (
            <div
              key={index}
              className={`group cursor-pointer transition-all duration-500 ${
                isVisible ? 'animate-fade-in' : ''
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="card-spotify p-6 text-center hover:scale-105 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300">
                <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white font-bold text-xl group-hover:scale-110 transition-transform duration-300">
                  {client.logo}
                </div>
                <div className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                  {client.name}
                </div>
              </div>
            </div>
          ))}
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