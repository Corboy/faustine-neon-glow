import portfolioLogo from '@/assets/portfolio-logo.jpg';
import portfolioPoster from '@/assets/portfolio-poster.jpg';
import portfolioColor from '@/assets/portfolio-color.jpg';
import portfolioAnimation from '@/assets/portfolio-animation.jpg';
import portfolioWebsite from '@/assets/portfolio-website.jpg';
import portfolioLivestream from '@/assets/portfolio-livestream.jpg';

const Portfolio = () => {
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

  return (
    <section id="portfolio" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="text-gradient">Portfolio</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of creative projects across different disciplines
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-[var(--radius)] bg-card hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {project.title}
                  </h3>
                  <p className="text-primary font-medium">
                    {project.category}
                  </p>
                </div>
              </div>

              {/* Glow effect */}
              <div className="absolute inset-0 rounded-[var(--radius)] ring-0 group-hover:ring-2 group-hover:ring-primary/50 transition-all duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;