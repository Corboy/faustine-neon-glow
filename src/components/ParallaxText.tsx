import { useEffect, useRef, useState } from 'react';

interface ParallaxTextProps {
  text: string;
  speed?: number;
  className?: string;
}

const ParallaxText = ({ text, speed = 0.5, className = '' }: ParallaxTextProps) => {
  const textRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (textRef.current) {
        const rect = textRef.current.getBoundingClientRect();
        const scrolled = window.pageYOffset;
        const rate = scrolled * -speed;
        setOffset(rate);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return (
    <div
      ref={textRef}
      className={`transform-gpu ${className}`}
      style={{
        transform: `translateY(${offset}px)`,
      }}
    >
      {text}
    </div>
  );
};

export default ParallaxText;