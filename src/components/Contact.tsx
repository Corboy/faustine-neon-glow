import { Mail, Phone, MapPin, MessageCircle, Send } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import ContactForm from './ContactForm';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const Contact = () => {
  const { t } = useLanguage();
  const { elementRef, isVisible } = useScrollAnimation();

  const handleWhatsApp = () => {
    window.open('https://wa.me/255757123456?text=Hello%20Faustine%2C%20I%20would%20like%20to%20discuss%20a%20project%20with%20you.', '_blank');
  };

  const handleEmail = () => {
    window.location.href = 'mailto:faustine@example.com?subject=Project Inquiry&body=Hello Faustine, I would like to discuss a project with you.';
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
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-readable">
            Ready to bring your creative vision to life? Let's discuss your project and make it happen.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4"></div>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="card-spotify text-center group hover:scale-105 transition-all duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Phone</h3>
              <p className="text-primary font-medium mb-2">+255 757 123 456</p>
              <p className="text-sm text-muted-foreground">Call for immediate assistance</p>
            </div>

            <div className="card-spotify text-center group hover:scale-105 transition-all duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Email</h3>
              <p className="text-primary font-medium mb-2">faustine@example.com</p>
              <p className="text-sm text-muted-foreground">Send a detailed message</p>
            </div>

            <div className="card-spotify text-center group hover:scale-105 transition-all duration-300 cursor-pointer" onClick={handleWhatsApp}>
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500/10 rounded-full mb-4 group-hover:bg-green-500/20 transition-colors duration-300">
                <MessageCircle className="w-6 h-6 text-green-500" />
              </div>
              <h3 className="text-lg font-semibold mb-2">WhatsApp</h3>
              <p className="text-green-500 font-medium mb-2">Chat on WhatsApp</p>
              <p className="text-sm text-muted-foreground">Quick chat and file sharing</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="card-spotify text-center">
              <h3 className="text-xl font-semibold mb-4">Ready to Start Your Project?</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed text-readable">
                Whether you need a complete brand identity, stunning motion graphics, professional color grading, 
                or a modern website, I'm here to help bring your vision to life with creativity and precision.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={handleEmail}
                  className="btn-primary flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
                <button
                  onClick={handleWhatsApp}
                  className="btn-secondary flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Chat
                </button>
              </div>
            </div>

            <ContactForm />
          </div>

          {/* Google Maps Embed */}
          <div className="mt-16 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-center mb-8">Find Me in Dar es Salaam</h3>
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63371.80598900344!2d39.20891604999999!3d-6.8160720500000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x185c4c73323e5515%3A0x70c9c4a57b857847!2sDar%20es%20Salaam%2C%20Tanzania!5e0!3m2!1sen!2s!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              ></iframe>
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent to-background/10"></div>
            </div>
          </div>

          {/* Background decoration */}
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-accent/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
      </div>
    </section>
  );
};

export default Contact;