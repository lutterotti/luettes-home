"use client";

import { useState, useEffect } from "react";

export const TypewriterText = () => {
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const triggerRandomGlitch = () => {
      // Random delay between 2-8 seconds
      const delay = Math.random() * 2000 + 600;

      setTimeout(() => {
        setIsGlitching(true);
        // Glitch duration: 100-400ms
        const glitchDuration = Math.random() * 600 + 50;
        setTimeout(() => {
          setIsGlitching(false);
          triggerRandomGlitch();
        }, glitchDuration);
      }, delay);
    };

    triggerRandomGlitch();
  }, []);

  return (
    <h1
      className="animate-typewriter overflow-hidden whitespace-nowrap border-r-4 border-r-black dark:border-r-white pr-5 text-5xl text-white font-mono relative group cursor-pointer"
      data-text="luettes_ "
    >
      <span className="relative z-10">luettes_ &nbsp;</span>
      <span
        className={`absolute top-0 left-0 transition-opacity duration-200 text-cyan-400 -translate-x-[2px] ${
          isGlitching
            ? "opacity-80 animate-flicker"
            : "opacity-0 group-hover:opacity-80 group-hover:animate-flicker"
        }`}
        aria-hidden="true"
      >
        luettes_ &nbsp;
      </span>
      <span
        className={`absolute top-0 left-0 transition-opacity duration-200 text-red-500 translate-x-[2px] ${
          isGlitching
            ? "opacity-80 animate-flicker"
            : "opacity-0 group-hover:opacity-80 group-hover:animate-flicker"
        }`}
        aria-hidden="true"
      >
        luettes_ &nbsp;
      </span>
    </h1>
  );
};
