import { Star, Quote } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import CTASection from './CTASection';

const Testimonials = () => {
  const { t } = useLanguage();
  const { elementRef, isVisible } = useScrollAnimation();

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO, TechStart',
      content: 'Faustine delivered exceptional logo design and branding. The attention to detail and creative vision exceeded our expectations.',
      rating: 5,
      image: '/src/assets/profile-faustine.jpg'
    },
    {
      name: 'Michael Chen',
      role: 'Marketing Director',
      content: 'Outstanding color grading work on our promotional videos. The visual transformation was remarkable and boosted our engagement.',
      rating: 5,
      image: '/src/assets/profile-faustine.jpg'
    },
    {
      name: 'Amina Hassan',
      role: 'Content Creator',
      content: 'Professional livestream setup and ongoing support. My streams look amazing and run smoothly thanks to Faustine\'s expertise.',
      rating: 5,
      image: '/src/assets/profile-faustine.jpg'
    },
    {
      name: 'David Wilson',
      role: 'Restaurant Owner',
      content: 'Beautiful website development with perfect responsive design. Our online presence has significantly improved our business.',
      rating: 5,
      image: '/src/assets/profile-faustine.jpg'
    }
  ];

  return (
    <section id="testimonials" className="py-20 relative overflow-hidden">
      <div 
        ref={elementRef}
        className={`container mx-auto px-6 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t('testimonials.title')}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`group bg-card/50 backdrop-blur-sm rounded-2xl p-8 border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-2 ${
                isVisible ? 'animate-fade-in' : ''
              }`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="flex items-center mb-6">
                <div className="relative">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-primary/30"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-primary rounded-full p-1">
                    <Quote className="w-3 h-3 text-primary-foreground" />
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-semibold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  <div className="flex items-center mt-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                  </div>
                </div>
              </div>
              
              <blockquote className="text-muted-foreground leading-relaxed italic">
                "{testimonial.content}"
              </blockquote>
            </div>
          ))}
        </div>

        <CTASection 
          title="Join Our Satisfied Clients"
          subtitle="Ready to experience exceptional creative services? Let's discuss your project and bring your vision to life."
        />

        {/* Background decoration */}
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-accent/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>
    </section>
  );
};

export default Testimonials;