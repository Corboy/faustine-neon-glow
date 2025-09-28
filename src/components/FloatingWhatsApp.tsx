import { MessageCircle } from 'lucide-react';

const FloatingWhatsApp = () => {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/255757123456?text=Hello%20Faustine%2C%20I%20would%20like%20to%20discuss%20a%20project%20with%20you.', '_blank');
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className="whatsapp-float group"
      title="Contact via WhatsApp"
      aria-label="Contact via WhatsApp"
    >
      <MessageCircle className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-200" />
    </button>
  );
};

export default FloatingWhatsApp;