import { Phone, Mail, MessageCircle } from 'lucide-react';
import ContactForm from './ContactForm';

const Contact = () => {
  const contactMethods = [
    {
      icon: <Phone className="w-6 h-6" />,
      label: 'Phone',
      value: '+255752753116',
      href: 'tel:+255752753116',
      description: 'Call for immediate assistance'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      label: 'Email',
      value: 'faustinefransinci@gmail.com',
      href: 'mailto:faustinefransinci@gmail.com',
      description: 'Send a detailed message'
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      label: 'WhatsApp',
      value: 'Chat on WhatsApp',
      href: 'https://wa.me/255752753116',
      description: 'Quick chat and file sharing'
    }
  ];

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Start Your Project <span className="text-gradient">Today</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ready to bring your creative vision to life? Get in touch and let's discuss your project
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {contactMethods.map((method, index) => (
              <a
                key={index}
                href={method.href}
                className="card-spotify text-center group hover:scale-105 transition-all duration-300 block"
                target={method.label === 'WhatsApp' ? '_blank' : undefined}
                rel={method.label === 'WhatsApp' ? 'noopener noreferrer' : undefined}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <div className="text-primary">
                    {method.icon}
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2">{method.label}</h3>
                <p className="text-primary font-medium mb-2">{method.value}</p>
                <p className="text-sm text-muted-foreground">{method.description}</p>
              </a>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="card-spotify text-center">
              <h3 className="text-xl font-semibold mb-4">Ready to Start Your Project?</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Whether you need a complete brand identity, stunning motion graphics, professional color grading, 
                or a modern website, I'm here to help bring your vision to life with creativity and precision.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="mailto:faustinefransinci@gmail.com"
                  className="btn-primary"
                >
                  Send Message
                </a>
                <a
                  href="https://wa.me/255752753116"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  WhatsApp Chat
                </a>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;