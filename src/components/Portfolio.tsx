import { useState } from 'react';
import portfolioLogo from '@/assets/portfolio-logo.jpg';
import portfolioPoster from '@/assets/portfolio-poster.jpg';
import portfolioColor from '@/assets/portfolio-color.jpg';
import portfolioAnimation from '@/assets/portfolio-animation.jpg';
import portfolioWebsite from '@/assets/portfolio-website.jpg';
import portfolioLivestream from '@/assets/portfolio-livestream.jpg';
import PortfolioFilter from './PortfolioFilter';
import PortfolioLightbox from './PortfolioLightbox';
import CTASection from './CTASection';
import InteractiveCard from './InteractiveCard';

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const projects = [
    {
      id: 1,
      title: 'Brand Identity Design',
      category: 'Logo Design',
      image: portfolioLogo,
    },
    {
      id: 2,
      title: 'Movie Poster Design',
      category: 'Graphic Design',
      image: portfolioPoster,
    },
    {
      id: 3,
      title: 'Cinematic Color Grading',
      category: 'Color Grading',
      image: portfolioColor,
    },
    {
      id: 4,
      title: 'Motion Graphics Animation',
      category: 'Animation',
      image: portfolioAnimation,
    },
    {
      id: 5,
      title: 'Responsive Web Design',
      category: 'Web Development',
      image: portfolioWebsite,
    },
    {
      id: 6,
      title: 'Live Streaming Setup',
      category: 'Livestream',
      image: portfolioLivestream,
    },
  ];

  const categories = ['All', 'Logo Design', 'Graphic Design', 'Color Grading', 'Animation', 'Web Development', 'Livestream'];
  
  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section id="portfolio" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="text-gradient">Portfolio</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-readable">
            A showcase of creative projects across different disciplines
          </p>
        </div>

        <PortfolioFilter 
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {filteredProjects.map((project, index) => (
            <InteractiveCard
              key={project.id}
              className="group relative overflow-hidden rounded-[var(--radius)] bg-card transition-all duration-500 cursor-pointer slide-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
              intensity={20}
            >
              <div onClick={() => openLightbox(index)}>
                <div className="aspect-video overflow-hidden relative rounded-[var(--radius)]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
                  />
                  
                  {/* Play icon for animation/video projects */}
                  {(project.category === 'Animation' || project.category === 'Livestream') && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-16 h-16 bg-primary/80 rounded-full flex items-center justify-center backdrop-blur-sm">
                        <div className="w-0 h-0 border-l-[10px] border-l-primary-foreground border-y-[6px] border-y-transparent ml-1"></div>
                      </div>
                    </div>
                  )}
                  
                  {/* 3D Glow Effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
                    style={{ 
                      boxShadow: 'inset 0 0 30px hsl(var(--primary) / 0.3), 0 0 20px hsl(var(--primary) / 0.2)' 
                    }} 
                  />
                </div>
                
                {/* Enhanced overlay with better gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl font-bold text-foreground mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      {project.title}
                    </h3>
                    <p className="text-primary font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                      {project.category}
                    </p>
                    <div className="w-12 h-1 bg-primary mt-3 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 delay-150"></div>
                  </div>
                </div>

                {/* Enhanced glow effect with color variations */}
                <div className={`absolute inset-0 rounded-[var(--radius)] ring-0 group-hover:ring-2 transition-all duration-300 ${
                  project.category === 'Logo Design' ? 'group-hover:ring-green-500/50 group-hover:shadow-lg group-hover:shadow-green-500/20' :
                  project.category === 'Animation' ? 'group-hover:ring-blue-500/50 group-hover:shadow-lg group-hover:shadow-blue-500/20' :
                  project.category === 'Color Grading' ? 'group-hover:ring-purple-500/50 group-hover:shadow-lg group-hover:shadow-purple-500/20' :
                  project.category === 'Web Development' ? 'group-hover:ring-teal-500/50 group-hover:shadow-lg group-hover:shadow-teal-500/20' :
                  'group-hover:ring-primary/50 group-hover:shadow-lg group-hover:shadow-primary/20'
                }`}></div>
              </div>
            </InteractiveCard>
          ))}
        </div>

        <CTASection 
          title="Ready to Start Your Next Project?"
          subtitle="Let's work together to bring your creative vision to life with professional design and development services."
        />

        <PortfolioLightbox 
          projects={filteredProjects}
          currentIndex={lightboxIndex}
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
        />
      </div>
    </section>
  );
};

export default Portfolio;