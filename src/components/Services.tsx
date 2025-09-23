import { Check, Palette, Play, Camera, Code } from 'lucide-react';

const Services = () => {
  const services = [
    {
      category: 'Logo Design',
      icon: <Palette className="w-6 h-6" />,
      color: 'text-green-500',
      plans: [
        {
          name: 'Starter',
          price: '30k',
          features: ['2 Logo concepts', 'Basic revisions', 'PNG format', '48hr delivery']
        },
        {
          name: 'Standard',
          price: '50k',
          features: ['3 Logo concepts', '3 Revisions', 'PNG + JPG formats', 'Source files', '24hr delivery']
        },
        {
          name: 'Pro',
          price: '85k',
          features: ['5 Logo concepts', 'Unlimited revisions', 'All formats', 'Brand guidelines', 'Same day delivery'],
          popular: true
        },
        {
          name: 'Premium',
          price: '150k',
          features: ['10 Logo concepts', 'Brand identity pack', 'All formats + Vector', 'Complete brand guide', 'Priority support']
        }
      ]
    },
    {
      category: 'Logo Animation',
      icon: <Play className="w-6 h-6" />,
      color: 'text-blue-500',
      plans: [
        {
          name: 'Basic',
          price: '50k',
          features: ['Simple animation', '5 second duration', 'MP4 format', '48hr delivery']
        },
        {
          name: 'Pro',
          price: '100k',
          features: ['Advanced animation', '10 second duration', 'Multiple formats', 'Sound effects', '24hr delivery'],
          popular: true
        },
        {
          name: 'Premium',
          price: '500k',
          features: ['Complex animation', 'Custom duration', 'All formats', 'Sound design', 'Intro/outro versions']
        }
      ]
    },
    {
      category: 'Color Grading',
      icon: <Camera className="w-6 h-6" />,
      color: 'text-purple-500',
      plans: [
        {
          name: 'Basic',
          price: '100k',
          features: ['Up to 30 minutes', 'Basic color correction', 'Rec709 standard', '48hr delivery']
        },
        {
          name: 'Pro',
          price: '500k',
          features: ['Up to 2 hours', 'Advanced grading', 'Multiple formats', 'LUT creation', '24hr delivery'],
          popular: true
        },
        {
          name: 'Cinematic',
          price: '1,000,000',
          features: ['Unlimited duration', 'Cinema-grade grading', 'HDR support', 'Custom LUTs', 'Same day delivery']
        }
      ]
    },
    {
      category: 'Other Services',
      icon: <Code className="w-6 h-6" />,
      color: 'text-teal-500',
      plans: [
        {
          name: 'Livestreaming',
          price: '100k',
          features: ['Stream setup', 'OBS configuration', 'Multi-platform', 'Live support']
        },
        {
          name: 'Website Development',
          price: '1,000,000',
          features: ['Custom design', 'Responsive layout', 'Modern framework', 'SEO optimized']
        },
        {
          name: 'Hosting & Email',
          price: '100k',
          features: ['Domain setup', 'Business email', 'SSL certificate', 'Monthly maintenance']
        }
      ]
    }
  ];

  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Services & <span className="text-gradient">Pricing</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional creative services with transparent pricing and clear deliverables
          </p>
        </div>

        <div className="space-y-16">
          {services.map((service, index) => (
            <div key={index} className="max-w-7xl mx-auto">
              <div className="flex items-center justify-center gap-3 mb-8">
                <div className={`${service.color} hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-primary">
                  {service.category}
                </h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {service.plans.map((plan, planIndex) => (
                  <div
                    key={planIndex}
                    className={`card-spotify relative hover:scale-105 transition-all duration-300 hover:shadow-2xl ${
                      plan.popular ? 'ring-2 ring-primary shadow-primary/20' : 'hover:shadow-lg'
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                          Most Popular
                        </span>
                      </div>
                    )}
                    
                    <div className="text-center mb-6">
                      <h4 className="text-xl font-semibold mb-2">{plan.name}</h4>
                      <div className="text-3xl font-bold text-primary">
                        {plan.price}
                        <span className="text-sm text-muted-foreground font-normal"> TSH</span>
                      </div>
                    </div>

                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center">
                          <Check className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <button 
                      className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 ${
                        plan.popular
                          ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                          : service.category === 'Logo Design'
                          ? 'border border-green-500 text-green-500 hover:bg-green-500 hover:text-background'
                          : service.category === 'Logo Animation'
                          ? 'border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-background'
                          : service.category === 'Color Grading'
                          ? 'border border-purple-500 text-purple-500 hover:bg-purple-500 hover:text-background'
                          : 'border border-teal-500 text-teal-500 hover:bg-teal-500 hover:text-background'
                      }`}
                    >
                      Choose Plan
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;