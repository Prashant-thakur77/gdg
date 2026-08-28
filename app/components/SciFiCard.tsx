"use client";

import React from 'react';
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SciFiCardProps {
  title?: string;
  category?: string;
  date?: string;
  logoSrc?: string;
  bgImageSrc?: string;
  themeColor?: string;
  onClick?: () => void;
  className?: string;
}

const SciFiCard: React.FC<SciFiCardProps> = ({
  title = "Project",
  category,
  date,
  logoSrc,
  bgImageSrc,
  themeColor = "#4285F4",
  onClick,
  className,
}) => {
  const image = bgImageSrc || logoSrc;

  return (
    <div
      onClick={onClick}
      className={cn(
        "relative group w-full aspect-[16/10] sm:aspect-video max-w-[360px] mx-auto cursor-pointer select-none",
        "transition-transform duration-300 ease-out hover:scale-105", 
        className
      )}
      style={{ ["--theme-color" as any]: themeColor }}
    >
      {/* 1. BACKGROUND LAYER */}
      <div 
        className="absolute inset-0 z-0 bg-gray-950 transition-all duration-500 overflow-hidden"
        style={{
          clipPath: "polygon(10% 0, 90% 0, 100% 15%, 100% 85%, 90% 100%, 10% 100%, 0 85%, 0 15%)"
        }}
      >
        {/* Default background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black opacity-100" />

        {/* Image Display */}
        {image && (
          <div 
            className="absolute inset-0 bg-cover bg-center transition-all duration-700 opacity-50 group-hover:opacity-85 group-hover:scale-110"
            style={{ backgroundImage: `url(${image})` }}
          />
        )}
        
        {/* Overlay to keep text readable */}
        <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-500" />
      </div>

      {/* 2. SVG BORDER OVERLAY */}
      <svg
        className="absolute inset-0 z-20 w-full h-full pointer-events-none drop-shadow-[0_0_8px_var(--theme-color)]"
        viewBox="0 0 400 250"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <path
          d="M40,5 L360,5 L395,40 L395,210 L360,245 L40,245 L5,210 L5,40 Z"
          stroke="var(--theme-color)"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
          className="opacity-90 transition-opacity duration-300"
        />
      </svg>

      {/* 3. CONTENT LAYER */}
      <div className="absolute inset-0 z-30 flex flex-col items-center justify-center p-4 sm:p-6 text-center">
        {category && (
          <span 
            className="inline-block px-4 py-1.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-2 border backdrop-blur-md shadow-sm"
            style={{ 
              color: themeColor, 
              borderColor: `${themeColor}70`, 
              backgroundColor: `${themeColor}20` 
            }}
          >
            {category}
          </span>
        )}

        <h2 className="text-xs sm:text-sm md:text-base font-extrabold uppercase tracking-wider text-white drop-shadow-[0_2px_10px_rgba(0,0,0,1)] line-clamp-2 px-2">
          {title}
        </h2>

        {date && (
          <p className="text-[11px] sm:text-xs text-gray-300 font-medium mt-1.5 drop-shadow-md">
            {date}
          </p>
        )}
      </div>
    </div>
  );
};

export default SciFiCard;