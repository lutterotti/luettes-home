"use client";

import { useState, useEffect } from "react";

const CURSOR_RADIUS = 125;

export const HeroArea = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      {/* Blurred background layer */}
      <div className="fixed inset-0 w-full h-screen bg-[url('/home.png')] blur-sm bg-cover bg-center bg-no-repeat -z-10 scale-105"></div>

      {/* Sharp layer revealed around cursor */}
      <div
        className="fixed inset-0 w-full h-screen bg-[url('/home.png')] bg-cover bg-center bg-no-repeat -z-10 scale-105 pointer-events-none"
        style={{
          maskImage: `radial-gradient(circle ${CURSOR_RADIUS}px at ${mousePos.x}px ${mousePos.y}px, black 10%, transparent 50%)`,
          WebkitMaskImage: `radial-gradient(circle ${CURSOR_RADIUS}px at ${mousePos.x}px ${mousePos.y}px, black 10%, transparent 50%)`,
        }}
      ></div>
    </>
  );
};
