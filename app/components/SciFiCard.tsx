"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface SciFiCardProps {
  title?: string;
  category?: string;
  logoSrc?: string;
  bgImageSrc?: string;
  themeColor?: string;
  onClick?: () => void;
  className?: string;
}

const SciFiCard: React.FC<SciFiCardProps> = ({
  title = "Project",
  category,
  logoSrc,
  themeColor = "#4285F4",
  onClick,
  className,
}) => {
  return (
    <div
      onClick={onClick}
      className={cn(
        "relative group w-full aspect-video cursor-pointer select-none",
        "transition-all duration-300 ease-out hover:scale-105", 
        className
      )}
      style={{ ["--theme-color" as any]: themeColor }}
    >
      {/* 1. BACKGROUND LAYER with Cyber Polygon Clip */}
      <div 
        className="absolute inset-0 z-0 bg-neutral-900 dark:bg-black transition-all duration-500 overflow-hidden rounded-2xl shadow-xl"
        style={{
          clipPath: "polygon(8% 0, 92% 0, 100% 12%, 100% 88%, 92% 100%, 8% 100%, 0 88%, 0 12%)"
        }}
      >
        {/* Default background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-800 to-black opacity-100" />

        {/* Project Thumbnail Image */}
        {logoSrc && (
          <div 
            className="absolute inset-0 bg-cover bg-center transition-all duration-700 opacity-70 group-hover:opacity-100 group-hover:scale-110"
            style={{ backgroundImage: `url(${logoSrc})` }}
          />
        )}
        
        {/* Dark overlay to keep text readable */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20 group-hover:from-black/70 group-hover:via-black/30 transition-colors duration-500" />
      </div>

      {/* 2. SVG SCI-FI BORDER OVERLAY */}
      <svg
        className="absolute inset-0 z-20 w-full h-full pointer-events-none drop-shadow-[0_0_12px_var(--theme-color)]"
        viewBox="0 0 400 250"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <path
          d="M32,5 L368,5 L395,30 L395,220 L368,245 L32,245 L5,220 L5,30 Z"
          stroke="var(--theme-color)"
          strokeWidth="2.5"
          vectorEffect="non-scaling-stroke"
          className="opacity-90 transition-opacity duration-300 group-hover:opacity-100 group-hover:stroke-width-3"
        />
      </svg>

      {/* 3. CONTENT LAYER */}
      <div className="absolute inset-0 z-30 flex flex-col items-center justify-end p-5 md:p-6 text-center">
        {category && (
          <span 
            className="inline-block px-2.5 py-0.5 rounded-full text-[10px] md:text-xs font-mono font-bold tracking-widest uppercase mb-1.5 shadow-sm bg-black/60 backdrop-blur-md border border-white/10"
            style={{ color: themeColor }}
          >
            {category}
          </span>
        )}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
          {title}
        </h2>
        <span className="text-[11px] font-mono text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-1">
          Click to explore details &rarr;
        </span>
      </div>
    </div>
  );
};

export default SciFiCard;