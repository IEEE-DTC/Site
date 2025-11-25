import { useEffect, useRef, useState, type ReactNode } from 'react';

interface AnimatedHeadingProps {
  children?: ReactNode;
  className?: string;
  lineColor?: string;
  lineWidth?: string;
  animationDuration?: number;
}

export const AnimatedHeading = ({ 
  children, 
  className = '', 
  lineColor = 'bg-primary',
  lineWidth = 'w-24',
  animationDuration = 1000
}: AnimatedHeadingProps) => {
  const elementRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [lineVisible, setLineVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setTimeout(() => setLineVisible(true), 200);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={elementRef} className={`relative ${className}`}>
      <div className={`transition-all duration-1000 ${isVisible ? 'animate-fade-up opacity-100' : 'opacity-0 translate-y-4'}`}>
        {children}
      </div>
      
      {/* Animated horizontal line */}
      <div className="flex items-center justify-center mt-4">
        <div className={`h-0.5 ${lineColor} transition-all duration-1000 ease-out ${lineVisible ? lineWidth : 'w-0'}`} />
      </div>
    </div>
  );
};