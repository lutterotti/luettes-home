export const TypewriterText = () => {
  return (
    <h1
      className="animate-typewriter overflow-hidden whitespace-nowrap border-r-4 border-r-black dark:border-r-white pr-5 text-5xl text-white font-mono relative group cursor-pointer"
      data-text="luettes_ "
    >
      <span className="relative z-10">luettes_ &nbsp;</span>
      <span
        className="absolute top-0 left-0 opacity-0 group-hover:opacity-80 group-hover:animate-flicker transition-opacity duration-200 text-cyan-400 -translate-x-[2px]"
        aria-hidden="true"
      >
        luettes_ &nbsp;
      </span>
      <span
        className="absolute top-0 left-0 opacity-0 group-hover:opacity-80 group-hover:animate-flicker transition-opacity duration-200 text-red-500 translate-x-[2px]"
        aria-hidden="true"
      >
        luettes_ &nbsp;
      </span>
    </h1>
  );
};
