import { useEffect, useRef, useState } from 'react';

interface UseCountUpOptions {
  duration?: number;
  threshold?: number;
  rootMargin?: string;
  startOnVisible?: boolean;
}

export const useCountUp = (
  endValue: number,
  options: UseCountUpOptions = {}
) => {
  const {
    duration = 2000,
    threshold = 0.2,
    rootMargin = '0px',
    startOnVisible = true
  } = options;

  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    const element = elementRef.current;
    if (!element || !startOnVisible) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isAnimating) {
          setIsVisible(true);
          startCountUp();
        } else if (!entry.isIntersecting && isAnimating) {
          setIsVisible(false);
          resetCount();
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [threshold, rootMargin, startOnVisible, isAnimating]);

  const startCountUp = () => {
    setIsAnimating(true);
    setCount(0);
    
    const startTime = Date.now();
    const startValue = 0;
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function (ease-out)
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(startValue + (endValue - startValue) * easeOut);
      
      setCount(currentValue);
      
      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        setIsAnimating(false);
      }
    };
    
    animationRef.current = requestAnimationFrame(animate);
  };

  const resetCount = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    setCount(0);
    setIsAnimating(false);
  };

  const formatCount = (value: number): string => {
    if (value >= 1000) {
      return `${(value / 1000).toFixed(1)}k+`;
    }
    return `${value}+`;
  };

  return {
    elementRef,
    count,
    formattedCount: formatCount(count),
    isVisible,
    isAnimating,
    startCountUp,
    resetCount
  };
};
