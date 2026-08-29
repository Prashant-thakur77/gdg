"use client";

import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Sparkles } from "lucide-react";

interface SciFiCardProps {
  title?: string;
  category?: string;
  logoSrc?: string;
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
        "relative group w-full aspect-[16/10] sm:aspect-video rounded-3xl overflow-hidden cursor-pointer select-none",
        "border border-border/80 dark:border-white/15 bg-card/80 backdrop-blur-xl shadow-xl",
        "transition-all duration-500 ease-out hover:scale-[1.03] hover:shadow-2xl",
        className
      )}
      style={{
        ["--theme-color" as any]: themeColor,
      }}
    >
      {/* Dynamic Theme Glow in Background */}
      <div 
        className="absolute -inset-2 rounded-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 blur-xl pointer-events-none"
        style={{ background: `radial-gradient(circle, ${themeColor} 0%, transparent 70%)` }}
      />

      {/* 1. Full Image Showcase Area */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-neutral-950/80 dark:bg-black/90">
        {logoSrc && (
          <div className="relative w-full h-full p-2 sm:p-3 flex items-center justify-center">
            {/* Background blurred glow of the image */}
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-30 blur-2xl scale-125 transition-transform duration-700 group-hover:scale-135"
              style={{ backgroundImage: `url(${logoSrc})` }}
            />
            {/* Main crisp unclipped image */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-inner flex items-center justify-center">
              <img
                src={logoSrc}
                alt={title}
                className="w-full h-full object-cover sm:object-contain object-center transition-all duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        )}

        {/* Smooth Bottom Gradient Overlay for typography readability */}
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/95 via-black/60 to-transparent pointer-events-none" />
      </div>

      {/* 2. Top Bar: Category Pill & Floating Arrow */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
        {category && (
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-mono font-bold tracking-wider uppercase bg-black/75 backdrop-blur-md text-white border shadow-md"
            style={{ borderColor: `${themeColor}66`, color: themeColor }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: themeColor }} />
            {category}
          </span>
        )}

        <div className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-70 group-hover:opacity-100 group-hover:scale-110 group-hover:bg-white group-hover:text-black transition-all shadow-md">
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>

      {/* 3. Bottom Content: Title & Action Indicator */}
      <div className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-6 flex flex-col justify-end text-left">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] mb-1 group-hover:translate-x-1 transition-transform">
          {title}
        </h2>
        <div className="flex items-center gap-2 text-xs font-mono text-gray-300 opacity-90 group-hover:opacity-100 transition-opacity">
          <span style={{ color: themeColor }} className="font-semibold">Explore Specifications</span>
          <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
        </div>
      </div>

      {/* 4. Active Theme Border Indicator on Hover */}
      <div 
        className="absolute inset-0 rounded-3xl border-2 border-transparent transition-colors duration-300 pointer-events-none"
        style={{ borderColor: `${themeColor}44` }}
      />
    </div>
  );
};

export default SciFiCard;