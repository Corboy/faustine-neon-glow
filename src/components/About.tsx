import React from 'react';
import profileImage from '@/assets/profile-faustine.jpg';

const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              About <span className="text-gradient">Me</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Creative professional with expertise across multiple disciplines
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden">
                <img
                  src={profileImage}
                  alt="Faustine Fransinci - Creative Professional"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent"></div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold mb-4">Faustine Fransinci</h3>
              
              <p className="text-foreground font-medium leading-relaxed">
                I'm a versatile creative professional specializing in graphic design, motion graphics, 
                and digital storytelling. With expertise in Rec709 color grading, livestream engineering, 
                and modern web development, I bring technical precision to every creative project.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                From crafting compelling brand identities to engineering seamless streaming experiences, 
                I combine artistic vision with technical expertise to deliver exceptional results that 
                engage audiences and drive impact.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="text-center p-4 card-spotify">
                  <div className="text-2xl font-bold text-primary mb-1">50+</div>
                  <div className="text-sm text-muted-foreground">Projects Completed</div>
                </div>
                <div className="text-center p-4 card-spotify">
                  <div className="text-2xl font-bold text-primary mb-1">5+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;