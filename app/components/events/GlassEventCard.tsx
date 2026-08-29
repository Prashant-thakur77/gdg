"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Users, ArrowRight, GitCommit } from "lucide-react";
import type { EventData } from "@/app/types/events";

interface GlassEventCardProps {
  event: EventData & { id?: string };
  index: number;
  themeColor?: string;
  commitHash?: string;
}

export const GlassEventCard: React.FC<GlassEventCardProps> = ({
  event,
  index,
  themeColor = "#4285F4",
  commitHash,
}) => {
  const eventId = event.id || event.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group relative w-full"
    >
      {/* Outer ambient glow on hover */}
      <div 
        className="absolute -inset-1 rounded-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 blur-xl pointer-events-none"
        style={{ backgroundColor: themeColor }}
      />

      {/* Glassmorphic Container */}
      <div className="relative overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] backdrop-blur-md shadow-xl dark:shadow-2xl transition-all duration-300 group-hover:border-black/20 dark:group-hover:border-white/25 group-hover:bg-white/95 dark:group-hover:bg-white/[0.07] max-w-full">
        
        {/* Top Accent Light Bar */}
        <div 
          className="h-1 w-full opacity-75 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `linear-gradient(90deg, ${themeColor}, transparent)`
          }}
        />

        {/* Card Content Layout */}
        <div className="flex flex-col md:flex-row gap-3.5 sm:gap-5 md:gap-6 p-3 sm:p-5 md:p-6 max-w-full overflow-hidden">
          
          {/* Image Thumbnail Container */}
          <div className="relative w-full md:w-52 lg:w-64 xl:w-72 h-44 sm:h-48 md:h-36 lg:h-44 xl:h-48 shrink-0 overflow-hidden rounded-xl border border-black/10 dark:border-white/10 bg-slate-100 dark:bg-black/40">
            <img
              src={event.image}
              alt={event.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            
            {/* Year / Tag Badge */}
            <div className="absolute top-2.5 sm:top-3 left-2.5 sm:left-3">
              <span 
                className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-xs font-mono font-bold text-white shadow-lg backdrop-blur-md border border-white/20"
                style={{ backgroundColor: `${themeColor}cc` }}
              >
                <GitCommit className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
                {event.year}
              </span>
            </div>
          </div>

          {/* Details & Info */}
          <div className="flex flex-col justify-between flex-1 min-w-0">
            <div>
              {/* Event Name */}
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 dark:group-hover:from-white dark:group-hover:to-gray-300 transition-all duration-300">
                {event.title}
              </h3>

              {/* Metadata Badges */}
              <div className="mt-2 sm:mt-2.5 flex flex-wrap items-center gap-2 sm:gap-4 text-[11px] sm:text-xs text-slate-700 dark:text-gray-300 font-mono">
                <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md">
                  <Calendar className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-blue-500 dark:text-blue-400" />
                  <span>{event.date}</span>
                </div>

                {event.participants && (
                  <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md">
                    <Users className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-emerald-600 dark:text-green-400" />
                    <span>{event.participants} Attended</span>
                  </div>
                )}
              </div>

              {/* Description */}
              <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-slate-600 dark:text-gray-400 line-clamp-2 md:line-clamp-3 leading-relaxed">
                {event.description}
              </p>
            </div>

            {/* Action CTA Link */}
            <div className="mt-4 sm:mt-5 pt-2.5 sm:pt-3 border-t border-slate-200 dark:border-white/5 flex flex-col sm:flex-row gap-2 sm:items-center justify-between">
              <span className="text-[11px] sm:text-xs font-mono text-slate-500 dark:text-gray-500 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: themeColor }} />
                Commit #{commitHash || index + 1}
              </span>

              <Link
                href={`/events/${eventId}`}
                className="inline-flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold text-slate-900 dark:text-white group/btn hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <span>Explore Event Details</span>
                <ArrowRight className="w-3.5 sm:w-4 h-3.5 sm:h-4 transition-transform group-hover/btn:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
