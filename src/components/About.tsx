import { useState } from 'react';
import profileFaustine from '@/assets/profile-faustine.jpg';
import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

const About = () => {
  const { t } = useLanguage();
  const { elementRef, isVisible } = useScrollAnimation();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const profileImages = [
    profileFaustine,
    profileFaustine, // You can add more images here
    profileFaustine,
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % profileImages.length);
  };

  const handleDownloadCV = () => {
    window.open('/Faustine_Fransinci_CV.pdf', '_blank');
  };

  return (
    <section id="about" className="py-20">
      <div 
        ref={elementRef}
        className={`container mx-auto px-6 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              About <span className="text-gradient">Me</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Creative professional with expertise across multiple disciplines
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="w-80 h-80 mx-auto relative group cursor-pointer" onClick={nextImage}>
                <img
                  src={profileImages[currentImageIndex]}
                  alt="Faustine Mollel"
                  className="w-full h-full object-cover rounded-2xl shadow-2xl hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 rounded-2xl ring-4 ring-primary/20 group-hover:ring-primary/40 transition-all duration-300"></div>
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl flex items-center justify-center">
                  <span className="text-white font-semibold bg-black/50 px-4 py-2 rounded-full">
                    Click to see more
                  </span>
                </div>
                
                {/* Image indicators */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {profileImages.map((_, index) => (
                    <div
                      key={index}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold mb-4">{t('about.name')}</h3>
              
              <p className="text-lg text-muted-foreground leading-relaxed mb-6 text-readable">
                {t('about.description')}
              </p>

              <div className="grid grid-cols-3 gap-4 pt-6">
                <div className="text-center p-5 card-spotify group hover:scale-105 transition-all duration-300 cursor-pointer">
                  <div className="text-3xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">5+</div>
                  <div className="text-sm text-muted-foreground font-medium">Years Experience</div>
                </div>
                <div className="text-center p-5 card-spotify group hover:scale-105 transition-all duration-300 cursor-pointer">
                  <div className="text-3xl font-bold text-accent mb-2 group-hover:scale-110 transition-transform">100+</div>
                  <div className="text-sm text-muted-foreground font-medium">Projects Completed</div>
                </div>
                <div className="text-center p-5 card-spotify group hover:scale-105 transition-all duration-300 cursor-pointer">
                  <div className="text-3xl font-bold text-green-500 mb-2 group-hover:scale-110 transition-transform">50+</div>
                  <div className="text-sm text-muted-foreground font-medium">Clients Served</div>
                </div>
              </div>

              <Button onClick={handleDownloadCV} className="w-full mt-6" size="lg">
                <Download className="w-4 h-4 mr-2" />
                Download CV
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;