import { useEffect, useState } from 'react';

const CustomCursor = () => {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    const updateCursor = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleMouseEnter = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target.matches('button, a, .magnetic, .hoverable')) {
        setIsHovering(true);
      }
    };

    const handleMouseLeave = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target.matches('button, a, .magnetic, .hoverable')) {
        setIsHovering(false);
      }
    };

    document.addEventListener('mousemove', updateCursor);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseenter', handleMouseEnter, true);
    document.addEventListener('mouseleave', handleMouseLeave, true);

    return () => {
      document.removeEventListener('mousemove', updateCursor);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseenter', handleMouseEnter, true);
      document.removeEventListener('mouseleave', handleMouseLeave, true);
    };
  }, []);

  return (
    <>
      {/* Custom cursor dot with 3D glow */}
      <div
        className={`fixed pointer-events-none z-50 transition-all duration-200 ease-out ${
          isHovering ? 'scale-150' : 'scale-100'
        } ${isClicking ? 'scale-75' : ''}`}
        style={{
          left: cursorPos.x,
          top: cursorPos.y,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div className="relative">
          <div className="w-3 h-3 bg-primary rounded-full opacity-90" />
          <div className="absolute inset-0 w-3 h-3 bg-primary rounded-full animate-ping opacity-40" />
          {isHovering && (
            <div className="absolute inset-0 w-6 h-6 -translate-x-1/4 -translate-y-1/4 bg-primary/30 rounded-full blur-md" />
          )}
        </div>
      </div>

      {/* Custom cursor ring with 3D effect */}
      <div
        className={`fixed pointer-events-none z-50 transition-all duration-300 ease-out ${
          isHovering ? 'scale-200 opacity-40' : 'scale-100 opacity-70'
        } ${isClicking ? 'scale-75' : ''}`}
        style={{
          left: cursorPos.x,
          top: cursorPos.y,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div className="relative">
          <div className="w-8 h-8 border-2 border-primary rounded-full" style={{ boxShadow: '0 0 10px hsl(var(--primary) / 0.5)' }} />
          {isHovering && (
            <div className="absolute inset-0 w-12 h-12 -translate-x-1/6 -translate-y-1/6 border border-accent rounded-full animate-pulse" />
          )}
        </div>
      </div>

      {/* Trailing effect */}
      <div
        className="fixed pointer-events-none z-40 transition-all duration-500 ease-out opacity-20"
        style={{
          left: cursorPos.x,
          top: cursorPos.y,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full blur-xl" />
      </div>
    </>
  );
};

export default CustomCursor;