import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  delay: number;
}

const ParticleBackground = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const generateParticles = () => {
      const colors = ['hsl(var(--spotify-green))', 'hsl(var(--spotify-orange))', 'hsl(var(--spotify-red))'];
      const newParticles: Particle[] = [];

      for (let i = 0; i < 15; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 8 + 4,
          color: colors[Math.floor(Math.random() * colors.length)],
          delay: Math.random() * 6,
        });
      }

      setParticles(newParticles);
    };

    generateParticles();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute particle-float opacity-20"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animationDelay: `${particle.delay}s`,
          }}
        >
          {/* Geometric shapes with neon glow */}
          {particle.id % 3 === 0 ? (
            <div 
              className="w-full h-full rounded-full" 
              style={{ 
                backgroundColor: particle.color,
                boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`
              }} 
            />
          ) : particle.id % 3 === 1 ? (
            <div 
              className="w-full h-full rotate-45" 
              style={{ 
                backgroundColor: particle.color,
                boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`
              }} 
            />
          ) : (
            <div 
              className="w-full h-full" 
              style={{ 
                background: `linear-gradient(135deg, ${particle.color}, transparent)`,
                clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
                boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`
              }} 
            />
          )}
        </div>
      ))}
      
      {/* Additional 3D gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent animate-pulse" style={{ animationDuration: '8s' }} />
    </div>
  );
};

export default ParticleBackground;