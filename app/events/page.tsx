"use client";

import React from "react";
import { motion } from "framer-motion";
import Carousel from "../components/Carousel";
import { NeuralBackground } from "../components/NeuralBackground-Red";
import { GitTimeline } from "../components/events/GitTimeline";
import { events as eventsData } from "../data/events-data";

export default function EventsPage() {
  const photos = [
    "https://images.unsplash.com/photo-1535295972055-1c762f4483e5?q=80&w=1000",
    "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1000",
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000",
    "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000",
    "https://images.unsplash.com/photo-1614728263952-84ea256f9679?q=80&w=1000",
  ];

  return (
    <main className="relative min-h-screen bg-slate-50 dark:bg-[#0a0a0a] text-slate-900 dark:text-white transition-colors duration-300 overflow-hidden">
      <NeuralBackground />

      <div className="relative z-10">
        {/* --- HEADER --- */}
        <div className="relative w-full pt-16 sm:pt-20 md:pt-24 pb-6 sm:pb-10 md:pb-12 px-3 sm:px-4 flex flex-col items-center justify-center">
          
          {/* Ambient Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] sm:w-[80%] h-[160px] sm:h-[200px] bg-gradient-to-r from-[#4285F4]/15 via-[#EA4335]/15 to-[#34A853]/15 blur-[80px] sm:blur-[100px] rounded-full pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 flex flex-col items-center text-center max-w-3xl"
          >
            {/* Title with Developer Brackets */}
            <div className="relative group">
              <div className="flex items-center justify-center gap-1.5 sm:gap-4 md:gap-6">
                <span className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-blue-500 to-blue-700 dark:from-blue-400 dark:to-blue-600 opacity-60 dark:opacity-40 font-mono select-none">&lt;</span>
                <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-slate-900 dark:text-white drop-shadow-sm dark:drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                  Event History
                </h1>
                <span className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-green-500 to-green-700 dark:from-green-400 dark:to-green-600 opacity-60 dark:opacity-40 font-mono select-none">/&gt;</span>
              </div>
              
              {/* Decorative Beam */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="h-[1px] mt-3 sm:mt-4 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-60"
              />
            </div>

            {/* Subtitle */}
            <p className="mt-3 sm:mt-5 md:mt-6 text-xs sm:text-sm md:text-base lg:text-lg text-slate-700 dark:text-gray-300 max-w-xs sm:max-w-md md:max-w-xl lg:max-w-2xl leading-relaxed font-medium px-2 sm:px-4">
              Explore the chronological commit history of GDG NIT Hamirpur's flagship
              <span className="text-[#4285F4] font-semibold mx-1">workshops</span>,
              <span className="text-[#EA4335] font-semibold mx-1">hackathons</span>, and
              <span className="text-[#FBBC04] font-semibold mx-1">orientations</span>.
            </p>

            {/* Google Dots */}
            <div className="mt-4 sm:mt-6 flex gap-2.5 sm:gap-3">
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0 }} className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#4285F4]" />
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0.2 }} className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#EA4335]" />
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0.4 }} className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#FBBC04]" />
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0.6 }} className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#34A853]" />
            </div>
          </motion.div>
        </div>

        {/* --- GITHUB COMMIT TIMELINE --- */}
        <div className="pb-16 sm:pb-24">
          <GitTimeline events={eventsData} />
        </div>

        {/* --- EVENT HIGHLIGHTS CAROUSEL --- */}
        <div className="border-t border-slate-300/60 dark:border-white/10 py-16 px-4 bg-slate-200/50 dark:bg-black/40 backdrop-blur-md">
          <div className="max-w-6xl mx-auto flex flex-col items-center justify-center text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl text-slate-900 dark:text-white font-bold mb-8">
              Event Moments & Highlights
            </h2>
            <Carousel images={photos} />
          </div>
        </div>
      </div>
    </main>
  );
}