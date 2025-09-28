import { ArrowRight, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

interface CTASectionProps {
  title: string;
  subtitle: string;
  showWhatsApp?: boolean;
}

const CTASection = ({ title, subtitle, showWhatsApp = true }: CTASectionProps) => {
  const { t } = useLanguage();

  const handleWhatsApp = () => {
    window.open('https://wa.me/255757123456?text=Hello%20Faustine%2C%20I%20would%20like%20to%20work%20with%20you%20on%20a%20project.', '_blank');
  };

  const handleEmail = () => {
    window.location.href = 'mailto:faustine@example.com?subject=Project Inquiry&body=Hello Faustine, I would like to discuss a project with you.';
  };

  return (
    <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-8 md:p-12 text-center my-16">
      <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
        {title}
      </h3>
      <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-readable">
        {subtitle}
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button
          onClick={handleEmail}
          size="lg"
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-primary/30"
        >
          Start Your Project
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
        
        {showWhatsApp && (
          <Button
            onClick={handleWhatsApp}
            variant="outline"
            size="lg"
            className="border-green-500 text-green-500 hover:bg-green-500 hover:text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Chat on WhatsApp
          </Button>
        )}
      </div>
    </div>
  );
};

export default CTASection;