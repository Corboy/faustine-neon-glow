import { useState } from 'react';
import { Phone, Mail, MessageCircle, Send, MapPin, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import ContactForm from '@/components/ContactForm';
import { toast } from '@/hooks/use-toast';

const Contact = () => {
  const { t } = useLanguage();
  const { elementRef, isVisible } = useScrollAnimation();
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleWhatsApp = () => {
    window.open('https://wa.me/255757123456?text=Hello%20Faustine%2C%20I%20would%20like%20to%20discuss%20a%20project%20with%20you.', '_blank');
  };

  const handleEmail = () => {
    window.location.href = 'mailto:faustine@example.com?subject=Project Inquiry&body=Hello Faustine, I would like to discuss a project with you.';
  };

  const handleFormSubmit = () => {
    setShowConfirmation(true);
    toast({
      title: "Message Sent Successfully!",
      description: "Thanks for reaching out. I'll reply within 24 hours.",
    });
    setTimeout(() => setShowConfirmation(false), 5000);
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      <div 
        ref={elementRef}
        className={`container mx-auto px-6 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('contact.title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to bring your creative vision to life? Let's discuss your project and create something amazing together.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Whether you need a stunning logo, professional color grading, or a complete web solution, 
                I'm here to help transform your ideas into reality.
              </p>
            </div>

            <div className="space-y-6">
              {/* Phone */}
              <div className="flex items-center space-x-4 p-4 card-spotify hover:scale-105 transition-transform duration-300">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold">Call Me</h4>
                  <p className="text-muted-foreground">+255 757 123 456</p>
                </div>
              </div>

              {/* Email */}
              <div 
                className="flex items-center space-x-4 p-4 card-spotify hover:scale-105 transition-transform duration-300 cursor-pointer"
                onClick={handleEmail}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold">Email Me</h4>
                  <p className="text-muted-foreground">faustine@example.com</p>
                </div>
              </div>

              {/* WhatsApp */}
              <div 
                className="flex items-center space-x-4 p-4 card-spotify hover:scale-105 transition-transform duration-300 cursor-pointer"
                onClick={handleWhatsApp}
              >
                <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-green-500" />
                </div>
                <div>
                  <h4 className="font-semibold">WhatsApp</h4>
                  <p className="text-muted-foreground">Quick response guaranteed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="space-y-6">
            {showConfirmation && (
              <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg flex items-center gap-3 mb-6">
                <Check className="w-5 h-5 text-green-500" />
                <div>
                  <p className="text-green-400 font-semibold">Message sent successfully!</p>
                  <p className="text-sm text-green-400/80">Thanks for reaching out. I'll reply within 24 hours.</p>
                </div>
              </div>
            )}
            <ContactForm onSubmit={handleFormSubmit} />
          </div>
        </div>

        {/* Google Maps Embed */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-2">Find Me Here</h3>
            <p className="text-muted-foreground">Located in the heart of Dar es Salaam, Tanzania</p>
          </div>
          <div className="relative rounded-lg overflow-hidden shadow-2xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.7989754345503!2d39.20644!3d-6.7924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x185c4b9f6b9a9f9f%3A0x1c8b7a1b1b1b1b1b!2sDar%20es%20Salaam%2C%20Tanzania!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-lg"
            />
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-accent/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>
    </section>
  );
};

export default Contact;