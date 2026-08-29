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

  const filteredEvents = useMemo(() => {
    if (selectedYear === "All") return events;
    return events.filter((e) => e.year === selectedYear);
  }, [events, selectedYear]);

  // Generate deterministic pseudo hash for git commit look
  const getCommitHash = (title: string, index: number) => {
    const chars = "0123456789abcdef";
    let hash = "";
    for (let i = 0; i < 7; i++) {
      hash += chars[(title.length * (i + 1) + index * 7) % chars.length];
    }
    return hash;
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6">
      
      {/* --- GITHUB COMMIT STATS BAR HEADER --- */}
      <div className="mb-10 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
            <GitBranch className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-blue-400 font-semibold px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20">
                main branch
              </span>
              <span className="text-xs text-gray-400 font-mono">
                {events.length} event commits logged
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white mt-1">
              GDG Activity Timeline
            </h2>
          </div>
        </div>

        {/* Year Selector Buttons (Commit Filter) */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-hide">
          <span className="text-xs font-mono text-gray-400 mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Filter:
          </span>
          {years.map((year) => {
            const isActive = selectedYear === year;
            return (
              <button
                key={year}
                onClick={() => setSelectedYear(year)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30 border border-blue-400/30"
                    : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5"
                }`}
              >
                {year === "All" ? "All Events" : `${year}`}
              </button>
            );
          })}
        </div>
      </div>

      {/* --- TIMELINE CONTAINER --- */}
      <div className="relative pl-6 sm:pl-10 border-l-2 border-dashed border-white/15 space-y-12 ml-3 sm:ml-6">
        
        <AnimatePresence mode="wait">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event, index) => {
              const themeColor = getThemeColor(index);
              const commitHash = getCommitHash(event.title, index);

              return (
                <div key={event.id || index} className="relative group">
                  
                  {/* --- GIT COMMIT NODE CIRCLE --- */}
                  <div
                    className="absolute -left-[31px] sm:-left-[47px] top-1.5 z-20 flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-[#0a0a0a] bg-black text-white shadow-lg transition-transform duration-300 group-hover:scale-125"
                    style={{
                      borderColor: themeColor,
                      boxShadow: `0 0 12px ${themeColor}66`
                    }}
                  >
                    <GitCommit className="w-4 h-4" style={{ color: themeColor }} />
                  </div>

                  {/* --- COMMIT METADATA HEADER --- */}
                  <div className="flex flex-wrap items-center gap-2 mb-3 font-mono text-xs text-gray-400">
                    <span className="text-blue-400 font-bold hover:underline cursor-pointer flex items-center gap-1">
                      <GitPullRequest className="w-3.5 h-3.5" />
                      commit {commitHash}
                    </span>
                    <span className="text-gray-600">•</span>
                    <span className="text-gray-300">{event.date}</span>
                    <span className="text-gray-600">•</span>
                    <span className="inline-flex items-center gap-1 text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 text-[11px]">
                      <CheckCircle2 className="w-3 h-3" /> verified event
                    </span>
                  </div>

                  {/* --- GLASSMORPHISM EVENT CARD --- */}
                  <GlassEventCard
                    event={event}
                    index={index}
                    themeColor={themeColor}
                  />
                </div>
              );
            })
          ) : (
            <div className="py-16 text-center text-gray-500 border border-dashed border-white/10 rounded-2xl bg-white/[0.02]">
              <p className="font-mono text-sm">NO COMMITS FOUND FOR {selectedYear}</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
