import { useEffect, useRef, useState } from 'react';

interface UseBidirectionalAnimationOptions {
  threshold?: number;
  rootMargin?: string;
  animationClass?: string;
  resetClass?: string;
}

export const useBidirectionalAnimation = (options: UseBidirectionalAnimationOptions = {}) => {
  const {
    threshold = 0.2,
    rootMargin = '0px',
    animationClass = 'animate-fade-up',
    resetClass = 'opacity-0 translate-y-8'
  } = options;

  const [isVisible, setIsVisible] = useState(false);
  const [animationState, setAnimationState] = useState<'hidden' | 'entering' | 'visible' | 'leaving'>('hidden');
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimationState('entering');
          setIsVisible(true);
          setTimeout(() => setAnimationState('visible'), 100);
        } else {
          setAnimationState('leaving');
          setTimeout(() => {
            setIsVisible(false);
            setAnimationState('hidden');
          }, 300);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [threshold, rootMargin]);

  const getAnimationClasses = () => {
    switch (animationState) {
      case 'entering':
      case 'visible':
        return `${animationClass} opacity-100`;
      case 'leaving':
      case 'hidden':
      default:
        return resetClass;
    }
  };

  return {
    elementRef,
    isVisible,
    animationState,
    getAnimationClasses
  };
};
