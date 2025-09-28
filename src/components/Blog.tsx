import { Calendar, User, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const Blog = () => {
  const { t } = useLanguage();
  const { elementRef, isVisible } = useScrollAnimation();

  const blogPosts = [
    {
      id: 1,
      title: 'Essential Design Principles for Modern Logos',
      excerpt: 'Discover the key principles that make logos memorable and effective in today\'s digital landscape.',
      category: 'Logo Design',
      date: '2024-01-15',
      author: 'Faustine',
      image: '/src/assets/portfolio-logo.jpg',
      readTime: '5 min read'
    },
    {
      id: 2,
      title: 'The Art of Color Grading in Cinematic Videos',
      excerpt: 'Learn professional color grading techniques to transform your videos into cinematic masterpieces.',
      category: 'Color Grading',
      date: '2024-01-10',
      author: 'Faustine',
      image: '/src/assets/portfolio-color.jpg',
      readTime: '8 min read'
    },
    {
      id: 3,
      title: 'Motion Graphics Trends for 2024',
      excerpt: 'Stay ahead with the latest motion graphics trends that are shaping the animation industry.',
      category: 'Animation',
      date: '2024-01-05',
      author: 'Faustine',
      image: '/src/assets/portfolio-animation.jpg',
      readTime: '6 min read'
    }
  ];

  return (
    <section id="blog" className="py-20 relative overflow-hidden">
      <div 
        ref={elementRef}
        className={`container mx-auto px-6 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Design <span className="text-gradient">Insights</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-readable">
            Expert tips, tutorials, and industry insights to elevate your creative projects
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {blogPosts.map((post, index) => (
            <article
              key={post.id}
              className={`group bg-card/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-2 cursor-pointer ${
                isVisible ? 'animate-fade-in' : ''
              }`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="aspect-video overflow-hidden relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-primary/90 text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  {post.category}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {new Date(post.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {post.author}
                  </div>
                  <span>{post.readTime}</span>
                </div>
                
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-muted-foreground text-readable mb-4">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-primary font-semibold group-hover:underline">
                    Read More
                  </span>
                  <ArrowRight className="w-5 h-5 text-primary transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Background decoration */}
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-accent/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>
    </section>
  );
};

export default Blog;