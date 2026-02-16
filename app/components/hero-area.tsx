"use client";

import { useState, useEffect } from "react";

const BASE_RADIUS = 125;
const PULSE_AMOUNT = 50;

export const HeroArea = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [pulseRadius, setPulseRadius] = useState(BASE_RADIUS);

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
      // Pulsate: ~1.5 second cycle
      const pulse = Math.sin(elapsed / 250) * PULSE_AMOUNT;
      setPulseRadius(BASE_RADIUS + pulse);
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <>
      {/* Blurred background layer */}
      <div className="fixed inset-0 w-full h-screen bg-[url('/home.png')] blur-sm bg-cover bg-center bg-no-repeat -z-10 scale-105"></div>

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
