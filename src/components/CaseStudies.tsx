import { useState } from 'react';
import { ExternalLink, ArrowRight, Play, Users, Target, TrendingUp } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import InteractiveCard from '@/components/InteractiveCard';
import MagneticButton from '@/components/MagneticButton';
import portfolioLogo from '@/assets/portfolio-logo.jpg';
import portfolioWebsite from '@/assets/portfolio-website.jpg';
import portfolioAnimation from '@/assets/portfolio-animation.jpg';

const CaseStudies = () => {
  const { t } = useLanguage();
  const { elementRef, isVisible } = useScrollAnimation();
  const [activeCase, setActiveCase] = useState(0);

  const caseStudies = [
    {
      id: 1,
      title: "Brand Identity Transformation",
      client: "TechCorp International",
      category: "Logo Design & Branding",
      image: portfolioLogo,
      duration: "3 months",
      team: "4 people",
      budget: "15M TSH",
      problem: "TechCorp needed a complete brand overhaul to enter international markets. Their existing identity looked outdated and didn't reflect their innovative technology solutions.",
      process: [
        "Market research and competitor analysis",
        "Brand positioning workshops with stakeholders",
        "Logo concept development and testing",
        "Brand guidelines creation",
        "Digital asset development"
      ],
      results: [
        "300% increase in brand recognition",
        "Successfully entered 5 new international markets",
        "40% increase in customer engagement",
        "Featured in Design Awards 2023"
      ],
      tools: ["Adobe Illustrator", "Figma", "After Effects", "Photoshop"],
      testimonial: "Faustine transformed our brand completely. The new identity perfectly captures our innovation and helped us expand globally.",
      clientRole: "CEO, TechCorp International"
    },
    {
      id: 2,
      title: "E-commerce Platform Design",
      client: "Zanzibar Spice Co.",
      category: "Web Development & UX",
      image: portfolioWebsite,
      duration: "4 months",
      team: "3 people",
      budget: "8M TSH",
      problem: "Local spice company wanted to reach international customers but lacked an online presence. They needed a complete e-commerce solution with cultural authenticity.",
      process: [
        "User experience research and personas",
        "Custom website architecture design",
        "Mobile-first responsive development",
        "Payment gateway integration",
        "SEO optimization and testing"
      ],
      results: [
        "500% increase in online sales",
        "Reached customers in 15+ countries",
        "98% customer satisfaction rating",
        "50% reduction in customer support queries"
      ],
      tools: ["React", "Node.js", "Stripe", "MongoDB", "AWS"],
      testimonial: "The website exceeded our expectations. We're now selling internationally and the user experience is seamless.",
      clientRole: "Founder, Zanzibar Spice Co."
    },
    {
      id: 3,
      title: "Corporate Motion Graphics",
      client: "Safari Bank",
      category: "Animation & Video",
      image: portfolioAnimation,
      duration: "2 months",
      team: "5 people",
      budget: "12M TSH",
      problem: "Safari Bank needed engaging video content for their digital transformation campaign to connect with younger demographics across East Africa.",
      process: [
        "Storyboard and concept development",
        "Character design and animation",
        "Motion graphics and effects",
        "Sound design and music",
        "Multi-language adaptation"
      ],
      results: [
        "2M+ video views across platforms",
        "150% increase in young adult customers",
        "Featured in African Creative Awards",
        "Expanded to 3 additional countries"
      ],
      tools: ["After Effects", "Cinema 4D", "Premiere Pro", "Audition"],
      testimonial: "The animation campaign was a game-changer for our brand. Young customers finally see us as modern and trustworthy.",
      clientRole: "Marketing Director, Safari Bank"
    }
  ];

  return (
    <section id="case-studies" className="py-20 relative overflow-hidden">
      <div 
        ref={elementRef}
        className={`container mx-auto px-6 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Case <span className="text-gradient">Studies</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Detailed look at successful projects and the impact they created for clients
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4"></div>
        </div>

        {/* Case Study Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {caseStudies.map((study, index) => (
            <MagneticButton
              key={study.id}
              onClick={() => setActiveCase(index)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeCase === index
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'border border-primary/30 text-primary hover:bg-primary/10'
              }`}
              strength={0.2}
            >
              {study.category}
            </MagneticButton>
          ))}
        </div>

        {/* Active Case Study */}
        <div className="max-w-6xl mx-auto">
          <InteractiveCard className="card-spotify overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Left: Image and Stats */}
              <div className="space-y-6">
                <div className="relative group overflow-hidden rounded-xl">
                  <img
                    src={caseStudies[activeCase].image}
                    alt={caseStudies[activeCase].title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="text-sm font-semibold">{caseStudies[activeCase].client}</div>
                    <div className="text-xs text-white/80">{caseStudies[activeCase].category}</div>
                  </div>
                </div>

                {/* Project Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-card/50 rounded-lg">
                    <div className="flex items-center justify-center mb-2">
                      <Target className="w-5 h-5 text-primary" />
                    </div>
                    <div className="text-sm font-semibold">{caseStudies[activeCase].duration}</div>
                    <div className="text-xs text-muted-foreground">Duration</div>
                  </div>
                  <div className="text-center p-4 bg-card/50 rounded-lg">
                    <div className="flex items-center justify-center mb-2">
                      <Users className="w-5 h-5 text-primary" />
                    </div>
                    <div className="text-sm font-semibold">{caseStudies[activeCase].team}</div>
                    <div className="text-xs text-muted-foreground">Team Size</div>
                  </div>
                  <div className="text-center p-4 bg-card/50 rounded-lg">
                    <div className="flex items-center justify-center mb-2">
                      <TrendingUp className="w-5 h-5 text-primary" />
                    </div>
                    <div className="text-sm font-semibold">{caseStudies[activeCase].budget}</div>
                    <div className="text-xs text-muted-foreground">Budget</div>
                  </div>
                </div>
              </div>

              {/* Right: Content */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2">{caseStudies[activeCase].title}</h3>
                  <p className="text-muted-foreground mb-4">{caseStudies[activeCase].problem}</p>
                </div>

                {/* Process */}
                <div>
                  <h4 className="text-lg font-semibold mb-3 flex items-center">
                    <Play className="w-5 h-5 text-primary mr-2" />
                    Process
                  </h4>
                  <ul className="space-y-2">
                    {caseStudies[activeCase].process.map((step, index) => (
                      <li key={index} className="flex items-start">
                        <ArrowRight className="w-4 h-4 text-primary mt-1 mr-2 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Results */}
                <div>
                  <h4 className="text-lg font-semibold mb-3 flex items-center">
                    <TrendingUp className="w-5 h-5 text-primary mr-2" />
                    Results
                  </h4>
                  <ul className="space-y-2">
                    {caseStudies[activeCase].results.map((result, index) => (
                      <li key={index} className="flex items-start">
                        <ArrowRight className="w-4 h-4 text-green-500 mt-1 mr-2 flex-shrink-0" />
                        <span className="text-sm font-semibold text-green-400">{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tools Used */}
                <div>
                  <h4 className="text-sm font-semibold mb-2 text-muted-foreground">Tools Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {caseStudies[activeCase].tools.map((tool, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Client Testimonial */}
                <div className="border-l-4 border-primary pl-4">
                  <p className="text-sm italic text-muted-foreground mb-2">
                    "{caseStudies[activeCase].testimonial}"
                  </p>
                  <div className="text-xs font-semibold">
                    — {caseStudies[activeCase].clientRole}
                  </div>
                </div>
              </div>
            </div>
          </InteractiveCard>
        </div>

        {/* Background decoration */}
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-accent/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>
    </section>
  );
};

export default CaseStudies;