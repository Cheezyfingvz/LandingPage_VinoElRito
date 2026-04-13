import { useEffect, useRef } from 'react';

interface UseScrollRevealOptions {
  threshold?: number;
  rootMargin?: string;
}

export function useScrollReveal(options: UseScrollRevealOptions = {}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const defaultOptions = {
      threshold: 0.1,
      rootMargin: '0px',
      ...options,
    };

    const callback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          entry.target.classList.remove('reveal-hidden');
        }
      });
    };

    const observer = new IntersectionObserver(callback, defaultOptions);

    if (containerRef.current) {
      const children = Array.from(containerRef.current.children);
      children.forEach((child) => {
        // Initial state
        child.classList.add('reveal-hidden');
        observer.observe(child);
      });
    }

    return () => {
      observer.disconnect();
    };
  }, [options]);

  return containerRef;
}
