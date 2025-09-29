import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import CTASection from '@/components/CTASection';
import MagneticButton from '@/components/MagneticButton';

const Testimonials = () => {
  const { t } = useLanguage();
  const { elementRef, isVisible } = useScrollAnimation();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Marketing Director',
      company: 'TechCorp International',
      companyLogo: 'TC',
      content: 'Exceptional work on our brand identity. The logo perfectly captures our company values and helped us expand internationally.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612c04b?w=150'
    },
    {
      name: 'Michael Chen',
      role: 'CEO',
      company: 'Safari Bank',
      companyLogo: 'SB',
      content: 'Professional motion graphics that elevated our marketing campaigns significantly. Young customers finally see us as modern.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'
    },
    {
      name: 'Emma Wilson',
      role: 'Creative Director',
      company: 'Zanzibar Spice Co.',
      companyLogo: 'ZS',
      content: 'Outstanding color grading work. The final video exceeded all our expectations and helped us reach international markets.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150'
    },
    {
      name: 'James Mitchell',
      role: 'Brand Manager',
      company: 'East Africa Media',
      companyLogo: 'EA',
      content: 'Incredible attention to detail and creativity. The website design perfectly represents our brand and improved user engagement.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'
    },
    {
      name: 'Amina Hassan',
      role: 'Founder',
      company: 'Creative Solutions',
      companyLogo: 'CS',
      content: 'Professional, reliable, and extremely talented. The logo animation brought our brand to life in ways we never imagined.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150'
    }
  ];

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 relative overflow-hidden">
      <div 
        ref={elementRef}
        className={`container mx-auto px-6 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('testimonials.title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            What our clients say about working with us
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4"></div>
        </div>

        {/* Main Testimonial Carousel */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="relative">
            <div className="card-spotify overflow-hidden">
              <div className="grid md:grid-cols-3 gap-8 items-center p-8">
                {/* Client Avatar & Company */}
                <div className="text-center">
                  <div className="relative mb-4">
                    <img
                      src={testimonials[currentTestimonial].image}
                      alt={testimonials[currentTestimonial].name}
                      className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-primary/20"
                    />
                    {/* Company Logo */}
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-xs font-bold text-primary-foreground">
                      {testimonials[currentTestimonial].companyLogo}
                    </div>
                  </div>
                  <h4 className="font-semibold text-lg">{testimonials[currentTestimonial].name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonials[currentTestimonial].role}</p>
                  <p className="text-xs text-primary font-semibold">{testimonials[currentTestimonial].company}</p>
                </div>

                {/* Testimonial Content */}
                <div className="md:col-span-2">
                  <div className="flex mb-4">
                    {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <blockquote className="text-lg italic text-muted-foreground mb-6 leading-relaxed">
                    "{testimonials[currentTestimonial].content}"
                  </blockquote>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="absolute top-1/2 -translate-y-1/2 -left-4">
              <MagneticButton
                onClick={prevTestimonial}
                className="w-12 h-12 rounded-full bg-card border border-primary/20 hover:border-primary hover:bg-primary/10 transition-all duration-300"
                strength={0.3}
              >
                <ChevronLeft className="w-5 h-5" />
              </MagneticButton>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 -right-4">
              <MagneticButton
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full bg-card border border-primary/20 hover:border-primary hover:bg-primary/10 transition-all duration-300"
                strength={0.3}
              >
                <ChevronRight className="w-5 h-5" />
              </MagneticButton>
            </div>
          </div>

          {/* Testimonial Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial ? 'bg-primary scale-110' : 'bg-muted hover:bg-primary/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* All Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`card-spotify hover:scale-105 hover:shadow-lg hover:shadow-primary/20 transition-all duration-500 cursor-pointer ${
                isVisible ? 'animate-fade-in' : ''
              } ${index === currentTestimonial ? 'ring-2 ring-primary' : ''}`}
              style={{ animationDelay: `${index * 200}ms` }}
              onClick={() => setCurrentTestimonial(index)}
            >
              <div className="flex items-center mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div className="flex-1">
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  <p className="text-xs text-primary">{testimonial.company}</p>
                </div>
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-xs font-bold text-primary">
                  {testimonial.companyLogo}
                </div>
              </div>
              
              <div className="flex mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              
              <p className="text-muted-foreground italic text-sm line-clamp-3">"{testimonial.content}"</p>
            </div>
          ))}
        </div>

        <CTASection 
          title="Join Our Satisfied Clients"
          subtitle="Ready to experience exceptional creative services? Let's discuss your project and bring your vision to life."
        />

        {/* Background decoration */}
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-accent/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>
    </section>
  );
};

export default Testimonials;