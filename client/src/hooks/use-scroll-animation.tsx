import { useEffect, useRef, useState } from 'react';

export function useScrollAnimation(threshold = 0.1, delay = 0) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true);
          }, delay);
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [threshold, delay]);

  return { ref, isVisible };
}

interface ScrollAnimationProps {
  children: React.ReactNode;
  className?: string;
  animationType?: 'fade-up' | 'fade-left' | 'fade-right' | 'scale' | 'on-scroll';
  delay?: number;
}

export function ScrollAnimation({ 
  children, 
  className = '', 
  animationType = 'fade-up', 
  delay = 0 
}: ScrollAnimationProps) {
  const { ref, isVisible } = useScrollAnimation(0.1, delay);

  return (
    <div
      ref={ref}
      className={`animate-${animationType} ${isVisible ? 'animate-in' : ''} ${className}`}
    >
      {children}
    </div>
  );
}