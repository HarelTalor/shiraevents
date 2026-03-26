"use client";

import { useEffect, useRef, useState, ReactNode } from "react";

export function ScrollReveal({ 
  children, 
  delay = 0, 
  className = "",
  type = "fade-up"
}: { 
  children: ReactNode, 
  delay?: number, 
  className?: string,
  type?: "fade-up" | "pop" 
}) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(entry.isIntersecting);
        });
      },
      // Trigger when 10% of the element is visible, slightly before it hits the bottom
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    
    const { current } = domRef;
    if (current) {
      observer.observe(current);
    }
    
    return () => {
      if (current) observer.unobserve(current);
    };
  }, []);

  const getAnimationClass = () => {
    if (!isVisible) {
      return type === "pop" ? "opacity-0 scale-75 translate-y-8" : "opacity-0 translate-y-12";
    }
    return "opacity-100 scale-100 translate-y-0";
  };

  return (
    <div
      ref={domRef}
      className={`transition-all duration-1000 ease-out will-change-[opacity,transform] ${getAnimationClass()} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
