"use client";

import { useState, useEffect, useRef } from "react";

const BASE_RADIUS = 125;
const PULSE_AMOUNT = 50;
const ENABLE_CURSOR_PULSE = false; // Toggle cursor pulsation

export const HeroArea = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [pulseRadius, setPulseRadius] = useState(BASE_RADIUS);
  const turbulenceRef = useRef<SVGFETurbulenceElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const startTime = Date.now();
    let animationId: number;

    const animate = () => {
      const elapsed = Date.now() - startTime;

      // Pulsate cursor radius (if enabled)
      if (ENABLE_CURSOR_PULSE) {
        const pulse = Math.sin(elapsed / 250) * PULSE_AMOUNT;
        setPulseRadius(BASE_RADIUS + pulse);
      }

      // Animate liquid glass turbulence - smooth baseFrequency oscillation
      if (turbulenceRef.current) {
        const t = elapsed * 0.0002; // Very slow
        const freq1 = 0.008 + Math.sin(t) * 0.002;
        const freq2 = 0.008 + Math.cos(t * 0.7) * 0.002;
        turbulenceRef.current.setAttribute(
          "baseFrequency",
          `${freq1} ${freq2}`
        );
      }

      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <>
      {/* SVG Filter for liquid glass effect */}
      <svg className="absolute w-0 h-0">
        <defs>
          <filter
            id="liquid-glass"
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feTurbulence
              ref={turbulenceRef}
              type="fractalNoise"
              baseFrequency="0.008 0.008"
              numOctaves="2"
              seed="92"
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="0.02" result="blur" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="blur"
              scale="10"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Blurred background layer with flowing liquid glass effect */}
      <div
        className="fixed inset-0 w-full h-screen bg-[url('/home.png')] blur-sm bg-cover bg-center bg-no-repeat -z-10 scale-105"
        style={{ filter: "blur(4px) url(#liquid-glass)" }}
      ></div>

      {/* Sharp layer revealed around cursor */}
      <div
        className="fixed inset-0 w-full h-screen bg-[url('/home.png')] bg-cover bg-center bg-no-repeat -z-10 scale-105 pointer-events-none"
        style={{
          maskImage: `radial-gradient(circle ${pulseRadius}px at ${mousePos.x}px ${mousePos.y}px, black 10%, transparent 50%)`,
          WebkitMaskImage: `radial-gradient(circle ${pulseRadius}px at ${mousePos.x}px ${mousePos.y}px, black 10%, transparent 50%)`,
        }}
      ></div>
    </>
  );
};
