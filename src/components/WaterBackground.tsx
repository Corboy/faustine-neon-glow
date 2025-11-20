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

    class WaveParticle {
      x: number;
      y: number;
      baseY: number;
      radius: number;
      speed: number;
      angle: number;
      color: string;
      opacity: number;

      constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
        this.baseY = y;
        this.radius = Math.random() * 3 + 1;
        this.speed = Math.random() * 0.02 + 0.01;
        this.angle = Math.random() * Math.PI * 2;
        const colors = [
          'rgba(147, 197, 114, 0.3)', // neon green
          'rgba(255, 215, 0, 0.3)',   // gold
          'rgba(147, 197, 114, 0.2)',
          'rgba(255, 215, 0, 0.2)',
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.opacity = Math.random() * 0.5 + 0.3;
      }

      update() {
        this.angle += this.speed;
        this.y = this.baseY + Math.sin(this.angle) * 30;
        this.x += Math.sin(this.angle * 0.5) * 0.5;

        // Wrap around screen
        if (this.x > canvas!.width + 10) this.x = -10;
        if (this.x < -10) this.x = canvas!.width + 10;
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        
        // Add glow effect
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.restore();
      }
    }

    // Create wave particles
    const particles: WaveParticle[] = [];
    const particleCount = 80;

    for (let i = 0; i < particleCount; i++) {
      const x = (canvas.width / particleCount) * i;
      const y = Math.random() * canvas.height;
      particles.push(new WaveParticle(x, y));
    }

    // Create flowing lines
    const createWaveLines = () => {
      ctx.strokeStyle = 'rgba(147, 197, 114, 0.1)';
      ctx.lineWidth = 2;
      ctx.beginPath();

      for (let i = 0; i < canvas.width; i += 5) {
        const y = canvas.height / 2 + Math.sin((i + Date.now() * 0.001) * 0.01) * 50;
        if (i === 0) {
          ctx.moveTo(i, y);
        } else {
          ctx.lineTo(i, y);
        }
      }
      ctx.stroke();

      // Second wave
      ctx.strokeStyle = 'rgba(255, 215, 0, 0.08)';
      ctx.beginPath();
      for (let i = 0; i < canvas.width; i += 5) {
        const y = canvas.height / 2 + Math.sin((i + Date.now() * 0.001 + 100) * 0.008) * 70;
        if (i === 0) {
          ctx.moveTo(i, y);
        } else {
          ctx.lineTo(i, y);
        }
      }
      ctx.stroke();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw wave lines
      createWaveLines();

      // Update and draw particles
      particles.forEach((particle) => {
        particle.update();
        particle.draw(ctx);
      });

      // Connect nearby particles with lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.save();
            ctx.globalAlpha = (1 - distance / 150) * 0.2;
            ctx.strokeStyle = 'rgba(147, 197, 114, 0.5)';
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
            ctx.restore();
          }
        }
      }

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
      style={{ opacity: 0.4 }}
    />
  );
};

export default WaterBackground;
