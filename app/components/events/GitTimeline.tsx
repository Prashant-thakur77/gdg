"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GitCommit, GitBranch, GitPullRequest, Calendar, Sparkles, Filter, CheckCircle2 } from "lucide-react";
import { GlassEventCard } from "./GlassEventCard";
import type { EventData } from "@/app/types/events";

interface GitTimelineProps {
  events: (EventData & { id?: string })[];
}

export const GitTimeline: React.FC<GitTimelineProps> = ({ events }) => {
  const [selectedYear, setSelectedYear] = useState<string>("2026");

  // Google Colors Palette
  const getThemeColor = (index: number) => {
    const colors = ["#4285F4", "#EA4335", "#FBBC04", "#34A853", "#A855F7"];
    return colors[index % colors.length];
  };

  const years = useMemo(() => {
    const unique = Array.from(new Set(events.map((e) => e.year))).sort().reverse();
    return ["All", ...unique];
  }, [events]);

  const getEventTimestamp = (event: EventData) => {
    try {
      const clean = event.date.replace(/Week of /i, "").replace(/–.*/, "").trim();
      const fullDateStr = clean.includes(event.year) ? clean : `${clean}, ${event.year}`;
      const time = Date.parse(fullDateStr);
      if (!isNaN(time)) return time;
    } catch {
      // fallback
    }
    return 0;
  };

  const filteredEvents = useMemo(() => {
    const list = selectedYear === "All" ? events : events.filter((e) => e.year === selectedYear);
    return [...list].sort((a, b) => getEventTimestamp(b) - getEventTimestamp(a));
  }, [events, selectedYear]);

  // Generate authentic pseudo-random git commit SHA hash
  const getCommitHash = (title: string, index: number) => {
    let hash = 0x811c9dc5;
    const seed = `${title}-${index}-git-commit-hash-seed-gdg`;
    for (let i = 0; i < seed.length; i++) {
      hash ^= seed.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    const hex = (hash >>> 0).toString(16) + "a9e8b7c3d1f05426";
    return hex.slice(0, 7);
  };

  return (
    <div className="w-full max-w-3xl lg:max-w-5xl xl:max-w-6xl 2xl:max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6">
      
      {/* --- GITHUB COMMIT STATS BAR HEADER --- */}
      <div className="mb-6 sm:mb-8 md:mb-10 rounded-2xl border border-black/10 dark:border-white/10 bg-white/80 dark:bg-white/[0.03] backdrop-blur-xl p-3.5 sm:p-5 md:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-3 sm:gap-4 max-w-full overflow-hidden">
        
        <div className="flex items-center gap-2.5 sm:gap-3 w-full md:w-auto justify-between md:justify-start min-w-0">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="p-2 sm:p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 shrink-0">
              <GitBranch className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="font-mono text-[10px] sm:text-xs text-blue-600 dark:text-blue-400 font-semibold px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 shrink-0">
                  main branch
                </span>
                <span className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-400 font-mono truncate">
                  {events.length} event commits logged
                </span>
              </div>
              <h2 className="text-sm sm:text-lg md:text-xl font-bold text-slate-900 dark:text-white mt-0.5 sm:mt-1 truncate">
                GDG Activity Timeline
              </h2>
            </div>
          </div>
        </div>

        {/* Year Selector Buttons (Commit Filter) */}
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full w-full md:w-auto pb-1 md:pb-0 scrollbar-hide pt-2 md:pt-0 border-t md:border-t-0 border-black/5 dark:border-white/5 shrink-0">
          <span className="text-xs font-mono text-gray-600 dark:text-gray-400 mr-1 flex items-center gap-1 shrink-0">
            <Filter className="w-3.5 h-3.5" /> Filter:
          </span>
          {years.map((year) => {
            const isActive = selectedYear === year;
            return (
              <button
                key={year}
                onClick={() => setSelectedYear(year)}
                className={`px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-lg text-xs font-mono font-medium transition-all duration-200 whitespace-nowrap shrink-0 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30 border border-blue-400/30"
                    : "bg-slate-200/70 dark:bg-white/5 text-slate-700 dark:text-gray-400 hover:bg-slate-300 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white border border-slate-300 dark:border-white/5"
                }`}
              >
                {year === "All" ? "All Events" : `${year}`}
              </button>
            );
          })}
        </div>
      </div>

      {/* --- TIMELINE CONTAINER --- */}
      <div className="relative pl-4 sm:pl-8 md:pl-10 border-l-2 border-dashed border-slate-300 dark:border-white/15 space-y-8 sm:space-y-10 md:space-y-12 ml-2 sm:ml-4 md:ml-6 max-w-full">
        
        <AnimatePresence mode="wait">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event, index) => {
              const themeColor = getThemeColor(index);
              const commitHash = getCommitHash(event.title, index);

              return (
                <div key={event.id || index} className="relative group">
                  
                  {/* --- GIT COMMIT NODE CIRCLE --- */}
                  <div
                    className="absolute -left-[27px] sm:-left-[39px] md:-left-[47px] top-1 z-20 flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full border-2 border-slate-200 dark:border-[#0a0a0a] bg-white dark:bg-black text-slate-900 dark:text-white shadow-lg transition-transform duration-300 group-hover:scale-125"
                    style={{
                      borderColor: themeColor,
                      boxShadow: `0 0 12px ${themeColor}66`
                    }}
                  >
                    <GitCommit className="w-3.5 h-3.5 sm:w-4 sm:h-4" style={{ color: themeColor }} />
                  </div>

                  {/* --- COMMIT METADATA HEADER --- */}
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3 font-mono text-[11px] sm:text-xs text-gray-500 dark:text-gray-400">
                    <span className="text-blue-600 dark:text-blue-400 font-bold hover:underline cursor-pointer flex items-center gap-1">
                      <GitPullRequest className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
                      commit {commitHash}
                    </span>
                    <span className="text-gray-400 dark:text-gray-600">•</span>
                    <span className="text-slate-700 dark:text-gray-300 font-semibold sm:font-normal">{event.date}</span>
                    <span className="text-gray-400 dark:text-gray-600">•</span>
                    <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 text-[10px] sm:text-[11px]">
                      <CheckCircle2 className="w-2.5 sm:w-3 h-2.5 sm:h-3" /> verified event
                    </span>
                  </div>

                  {/* --- GLASSMORPHISM EVENT CARD --- */}
                  <GlassEventCard
                    event={event}
                    index={index}
                    themeColor={themeColor}
                    commitHash={commitHash}
                  />
                </div>
              );
            })
          ) : (
            <div className="py-16 text-center text-gray-500 border border-dashed border-slate-300 dark:border-white/10 rounded-2xl bg-white/50 dark:bg-white/[0.02]">
              <p className="font-mono text-sm">NO COMMITS FOUND FOR {selectedYear}</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
