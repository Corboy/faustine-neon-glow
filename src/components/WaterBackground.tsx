import { useEffect, useRef } from 'react';

const WaterBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Underwater particle (marine snow/bubbles)
    class UnderwaterParticle {
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      opacity: number;
      maxOpacity: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedY = Math.random() * 0.3 + 0.1;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.maxOpacity = Math.random() * 0.3 + 0.1;
        this.opacity = this.maxOpacity;
      }

      update() {
        this.y -= this.speedY;
        this.x += this.speedX;
        
        // Gentle floating motion
        this.x += Math.sin(Date.now() * 0.001 + this.y * 0.01) * 0.2;

        if (this.y < -10) {
          this.y = canvas.height + 10;
          this.x = Math.random() * canvas.width;
        }
        if (this.x < -10) this.x = canvas.width + 10;
        if (this.x > canvas.width + 10) this.x = -10;

        // Fade in/out
        this.opacity = this.maxOpacity * (0.7 + Math.sin(Date.now() * 0.002 + this.y) * 0.3);
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = '#6dd5ed';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Fish silhouette
    class Fish {
      x: number;
      y: number;
      size: number;
      speed: number;
      opacity: number;
      depth: number;
      direction: number;
      waveOffset: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.depth = Math.random(); // 0 = far, 1 = close
        this.size = 20 + this.depth * 30;
        this.speed = 0.3 + this.depth * 0.5;
        this.opacity = 0.15 + this.depth * 0.15;
        this.direction = Math.random() > 0.5 ? 1 : -1;
        this.waveOffset = Math.random() * Math.PI * 2;
        
        if (this.direction === -1) {
          this.x = canvas.width + 100;
        } else {
          this.x = -100;
        }
      }

      update() {
        this.x += this.speed * this.direction;
        this.y += Math.sin(Date.now() * 0.001 + this.waveOffset) * 0.5;

        // Reset when off screen
        if (this.direction === 1 && this.x > canvas.width + 100) {
          this.x = -100;
          this.y = Math.random() * canvas.height;
        } else if (this.direction === -1 && this.x < -100) {
          this.x = canvas.width + 100;
          this.y = Math.random() * canvas.height;
        }
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = '#0a4d68';
        
        // Flip if moving left
        if (this.direction === -1) {
          ctx.translate(this.x, this.y);
          ctx.scale(-1, 1);
          ctx.translate(-this.x, -this.y);
        }

        // Draw simple fish shape
        ctx.beginPath();
        // Body
        ctx.ellipse(this.x, this.y, this.size, this.size * 0.4, 0, 0, Math.PI * 2);
        ctx.fill();

        // Tail
        ctx.beginPath();
        ctx.moveTo(this.x - this.size, this.y);
        ctx.lineTo(this.x - this.size * 1.5, this.y - this.size * 0.4);
        ctx.lineTo(this.x - this.size * 1.5, this.y + this.size * 0.4);
        ctx.closePath();
        ctx.fill();

        ctx.restore();
      }
    }

    // Caustic light rays
    class Caustic {
      points: { x: number; y: number; offset: number }[];
      speed: number;
      opacity: number;

      constructor() {
        this.points = [];
        this.speed = 0.0005 + Math.random() * 0.001;
        this.opacity = 0.03 + Math.random() * 0.04;
        
        // Create wavy line points
        for (let i = 0; i < canvas.width + 100; i += 50) {
          this.points.push({
            x: i,
            y: 0,
            offset: Math.random() * Math.PI * 2
          });
        }
      }

      update() {
        // Update each point's y position with sine wave
        this.points.forEach((point, i) => {
          point.y = Math.sin(Date.now() * this.speed + point.offset + i * 0.3) * 100;
        });
      }

      draw(ctx: CanvasRenderingContext2D, yOffset: number) {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        
        // Create gradient for light ray
        const gradient = ctx.createLinearGradient(0, yOffset, 0, yOffset + 200);
        gradient.addColorStop(0, 'rgba(109, 213, 237, 0.8)');
        gradient.addColorStop(0.5, 'rgba(109, 213, 237, 0.3)');
        gradient.addColorStop(1, 'rgba(109, 213, 237, 0)');

        // Draw wavy light beam
        ctx.beginPath();
        this.points.forEach((point, i) => {
          const x = point.x;
          const y = yOffset + point.y;
          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        });
        
        // Complete the shape
        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.closePath();
        
        ctx.fillStyle = gradient;
        ctx.fill();
        ctx.restore();
      }
    }

    // Initialize elements
    const particles: UnderwaterParticle[] = [];
    const particleCount = 60;
    for (let i = 0; i < particleCount; i++) {
      particles.push(new UnderwaterParticle());
    }

    const fish: Fish[] = [];
    const fishCount = 8;
    for (let i = 0; i < fishCount; i++) {
      fish.push(new Fish());
    }

    const caustics: Caustic[] = [];
    const causticCount = 4;
    for (let i = 0; i < causticCount; i++) {
      caustics.push(new Caustic());
    }

    const animate = () => {
      // Deep underwater gradient background
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#001a2e');
      gradient.addColorStop(0.5, '#002840');
      gradient.addColorStop(1, '#001520');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw caustic light rays
      caustics.forEach((caustic, i) => {
        caustic.update();
        caustic.draw(ctx, i * (canvas.height / causticCount));
      });

      // Draw and update particles
      particles.forEach(particle => {
        particle.update();
        particle.draw(ctx);
      });

      // Draw and update fish
      fish.forEach(f => {
        f.update();
        f.draw(ctx);
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.6 }}
    />
  );
};

export default WaterBackground;
