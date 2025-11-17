import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import PortfolioFilter from './PortfolioFilter';
import PortfolioLightbox from './PortfolioLightbox';
import CTASection from './CTASection';
import InteractiveCard from './InteractiveCard';

interface PortfolioProject {
  id: string;
  title: string;
  description: string | null;
  category: string;
  image_url: string | null;
  project_link: string | null;
  client_name: string | null;
  tools_used: string[] | null;
  results: string | null;
  featured: boolean;
}

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    const { data, error } = await supabase
      .from('portfolio_projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setProjects(data);
    }
    setIsLoading(false);
  };

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))];

  const handleProjectClick = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };


  if (isLoading) {
    return (
      <section id="portfolio" className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-gradient">Portfolio</span>
            </h2>
            <p className="text-muted-foreground">Loading projects...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="portfolio" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="text-gradient">Portfolio</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-readable">
            Explore my recent work across various creative disciplines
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
              <div onClick={() => handleProjectClick(index)}>
                <div className="aspect-video overflow-hidden relative rounded-[var(--radius)]">
                  {project.image_url ? (
                    <img
                      src={project.image_url}
                      alt={project.title}
                      className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
                    />
                  ) : (
                    <div className="w-full h-full bg-muted flex items-center justify-center">
                      <span className="text-muted-foreground">No image</span>
                    </div>
                  )}
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white space-y-2">
                      <h3 className="text-2xl font-bold tracking-tight">{project.title}</h3>
                      <p className="text-sm text-white/80 uppercase tracking-wider">{project.category}</p>
                      {project.description && (
                        <p className="text-sm line-clamp-2 text-white/90">{project.description}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </InteractiveCard>
          ))}
        </div>

        <CTASection 
          title="Ready to Start Your Next Project?"
          subtitle="Let's work together to bring your creative vision to life with professional design and development services."
        />

        <PortfolioLightbox 
          projects={filteredProjects.map(p => ({
            id: p.id,
            title: p.title,
            category: p.category,
            image: p.image_url || '',
            description: p.description || undefined,
            client: p.client_name || undefined,
            tools: p.tools_used || undefined,
            results: p.results || undefined,
            link: p.project_link || undefined,
          }))}
          currentIndex={lightboxIndex}
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          onNavigate={setLightboxIndex}
        />
      </div>
    </section>
  );
};

export default Portfolio;