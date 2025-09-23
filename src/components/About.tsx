import { Palette, Video, Monitor, Radio, Code, Zap } from 'lucide-react';

const About = () => {
  const skills = [
    {
      icon: <Palette className="w-6 h-6" />,
      title: 'Graphic Design',
      description: 'Creating stunning visual identities, logos, and brand materials that capture your unique vision.'
    },
    {
      icon: <Video className="w-6 h-6" />,
      title: 'Motion Graphics',
      description: 'Bringing static designs to life with captivating animations and dynamic visual storytelling.'
    },
    {
      icon: <Monitor className="w-6 h-6" />,
      title: 'Color Grading',
      description: 'Professional Rec709 color grading to enhance your footage with cinematic quality and mood.'
    },
    {
      icon: <Radio className="w-6 h-6" />,
      title: 'Livestream Engineering',
      description: 'Setting up professional streaming solutions with multi-platform broadcast capabilities.'
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: 'Web Development',
      description: 'Building modern, responsive websites with cutting-edge technologies and user-centric design.'
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Creative Solutions',
      description: 'Combining technical expertise with creative vision to deliver exceptional results.'
    }
  ];

  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              About <span className="text-gradient">Faustine</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A passionate creative professional with expertise across multiple disciplines
            </p>
          </div>

          <div className="mb-16">
            <div className="card-spotify max-w-3xl mx-auto text-center">
              <p className="text-lg leading-relaxed mb-6">
                I'm <span className="text-primary font-semibold">Faustine Fransinci</span>, a versatile creative professional 
                specializing in graphic design, motion graphics, and technical solutions. With years of experience in the 
                creative industry, I bring a unique blend of artistic vision and technical expertise to every project.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My expertise spans from creating compelling brand identities and stunning motion graphics to professional 
                Rec709 color grading that gives your content a cinematic edge. I also specialize in livestream engineering 
                and modern web development, ensuring your digital presence is both beautiful and functional.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="card-spotify text-center group"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <div className="text-primary">
                    {skill.icon}
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-3">{skill.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;