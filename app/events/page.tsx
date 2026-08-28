"use client";
import React, { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Carousel from "../components/Carousel";
import SciFiCard from "../components/SciFiCard";
import Link from "next/link";
import { ExternalLink, Sparkles } from "lucide-react";
import { BorderBeam } from "../components/ui/border-beam";
import { events as eventsData, upcomingEvents } from "../data/events-data";

export default function EventsPage() {
  const [years, setYears] = useState<string[]>([]);
  const [selectedYear, setSelectedYear] = useState("2026");

  const photos = [
    "https://images.unsplash.com/photo-1535295972055-1c762f4483e5?q=80&w=1000",
    "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1000",
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000",
    "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000",
    "https://images.unsplash.com/photo-1614728263952-84ea256f9679?q=80&w=1000",
  ];

  // Helper to assign neon colors
  const getThemeColor = (index: number) => {
    const colors = ["#EA4335", "#FBBC04", "#4285F4", "#34A853", "#FACC15"];
    return colors[index % colors.length];
  };

  // 1. Initialize Years (Run once)
  useEffect(() => {
    const uniqueYears = Array.from(new Set(eventsData.map((e) => e.year))).sort().reverse();
    setYears(uniqueYears);
    if (uniqueYears.length > 0) setSelectedYear(uniqueYears[0]);
  }, []);

  // 2. Filter Events INSTANTLY
  const filteredEvents = useMemo(() => {
    return eventsData.filter((event) => event.year === selectedYear);
  }, [selectedYear]);

  return (
    <main className="relative min-h-screen bg-[#0a0a0a] text-white">
      <div className="relative z-10">

        {/* --- HEADER --- */}
        <div className="relative w-full pt-16 sm:pt-24 pb-12 sm:pb-16 px-4 flex flex-col items-center justify-center z-10">
          
          {/* Background Blur */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[200px] bg-gradient-to-r from-[#4285F4]/10 via-[#EA4335]/10 to-[#34A853]/10 blur-[80px] rounded-full pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 flex flex-col items-center text-center"
          >
            {/* Title with Developer Brackets */}
            <div className="relative group">
              <div className="flex items-center justify-center gap-2 sm:gap-4 md:gap-8">
                <span className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-blue-400 to-blue-600 opacity-40 font-mono select-none">&lt;</span>
                <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                  Events
                </h1>
                <span className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-green-400 to-green-600 opacity-40 font-mono select-none">/&gt;</span>
              </div>
              
              {/* Decorative Underline Beam */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 0.5, duration: 1 }}
                className="h-[1px] mt-4 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"
              />
            </div>

            {/* Tagline */}
            <p className="mt-4 sm:mt-6 text-sm sm:text-base md:text-lg text-gray-400 max-w-xl leading-relaxed font-medium px-4 text-center">
              Learn, Connect, and Grow. Join our upcoming
              <span className="text-[#4285F4] mx-1 font-semibold">workshops</span>,
              <span className="text-[#EA4335] mx-1 font-semibold">hackathons</span>, and
              <span className="text-[#FBBC04] mx-1 font-semibold">tech talks</span>.
            </p>

            {/* Google Dots Decoration */}
            <div className="mt-6 flex gap-4">
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0 }} className="w-2.5 h-2.5 rounded-full bg-[#4285F4]" />
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0.2 }} className="w-2.5 h-2.5 rounded-full bg-[#EA4335]" />
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0.4 }} className="w-2.5 h-2.5 rounded-full bg-[#FBBC04]" />
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0.6 }} className="w-2.5 h-2.5 rounded-full bg-[#34A853]" />
            </div>
          </motion.div>
        </div>

        {/* --- MAIN CONTENT --- */}
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-24 pt-4">

          {/* =================================================== */}
          {/* --- UPCOMING EVENTS SECTION --- */}
          {/* =================================================== */}
          <section className="mb-24 sm:mb-32">
            {/* Theme Matched Heading */}
            <div className="flex flex-col items-center justify-center mb-10 sm:mb-14">
              <div className="flex items-center justify-center gap-3">
                <span className="text-2xl sm:text-3xl font-mono font-black text-[#4285F4] opacity-70 select-none">&lt;</span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Upcoming Events
                </h2>
                <span className="text-2xl sm:text-3xl font-mono font-black text-[#EA4335] opacity-70 select-none">/&gt;</span>
              </div>
              <div className="h-[2px] w-24 bg-gradient-to-r from-[#4285F4] via-[#EA4335] to-[#FBBC04] mt-3 rounded-full opacity-80" />
            </div>

            {/* Reduced width, centered device-friendly container */}
            <div className="flex flex-col gap-8 max-w-lg md:max-w-xl mx-auto w-full px-2 sm:px-0">
              {upcomingEvents.map((event, idx) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative w-full bg-[#0d0d12] border border-neutral-800 hover:border-neutral-700 rounded-3xl overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.6)] transition-all duration-300 group"
                >
                  {/* Subtle Border Beam effect on upcoming card */}
                  <BorderBeam
                    size={160}
                    duration={8}
                    borderWidth={1.5}
                    colorFrom="#4285F4"
                    colorTo="#EA4335"
                  />

                  {/* Banner Image - Centered and nicely proportioned per device */}
                  <div className="relative w-full h-44 sm:h-52 md:h-60 overflow-hidden bg-neutral-900">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d12] via-transparent to-transparent opacity-80" />
                  </div>

                  {/* Content & Action */}
                  <div className="p-5 sm:p-7 flex flex-col items-center text-center relative z-10 -mt-4">
                    {/* Category tag with padding around text and border */}
                    <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#4285F4]/15 border border-[#4285F4]/40 text-[#4285F4] text-xs sm:text-sm font-bold uppercase tracking-wider mb-4 shadow-sm">
                      <Sparkles className="w-4 h-4" />
                      {event.category || "EVENT"}
                    </span>

                    <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white mb-2 tracking-tight">
                      {event.title}
                    </h3>

                    <p className="text-gray-400 text-xs sm:text-sm font-medium mb-6">
                      {event.date}
                    </p>

                    {/* Theme-matching Button */}
                    <a
                      href={event.registerUrl || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative px-7 py-3 text-sm sm:text-base font-semibold rounded-full bg-[#4285F4] text-white hover:bg-gradient-to-r hover:from-[#EA4335] hover:via-[#FBBC05] hover:to-[#34A853] transition-all duration-500 hover:scale-105 hover:shadow-[0_0_30px_rgba(66,133,244,0.4)] flex items-center gap-2.5 overflow-hidden group/btn"
                    >
                      <span>{event.buttonText || "Get Notified"}</span>
                      <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                      <BorderBeam
                        size={80}
                        duration={5}
                        borderWidth={2}
                        colorFrom="#FBBC05"
                        colorTo="#EA4335"
                      />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* =================================================== */}
          {/* --- PAST EVENTS SECTION --- */}
          {/* =================================================== */}
          <section className="mb-24 sm:mb-32 pt-8">
            {/* Theme Matched Heading with generous spacing */}
            <div className="flex flex-col items-center justify-center mb-10 sm:mb-12">
              <div className="flex items-center justify-center gap-3">
                <span className="text-2xl sm:text-3xl font-mono font-black text-[#FBBC04] opacity-70 select-none">&lt;</span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Past Events
                </h2>
                <span className="text-2xl sm:text-3xl font-mono font-black text-[#34A853] opacity-70 select-none">/&gt;</span>
              </div>
              <div className="h-[2px] w-24 bg-gradient-to-r from-[#FBBC04] via-[#34A853] to-[#4285F4] mt-3 rounded-full opacity-80" />
            </div>

            {/* --- YEAR SELECTOR TABS --- */}
            <div className="w-full overflow-x-auto pb-8 mb-4">
              <div className="flex items-center justify-start sm:justify-center overflow-x-auto scrollbar-hide gap-3 px-2 snap-x min-w-max sm:min-w-0">
                {years.map((year) => (
                  <button
                    key={year}
                    onClick={() => setSelectedYear(year)}
                    className={`px-6 py-2.5 rounded-full transition-all duration-300 whitespace-nowrap text-sm sm:text-base font-semibold ${
                      selectedYear === year
                        ? "bg-[#4285F4] text-white shadow-[0_0_20px_rgba(66,133,244,0.4)] scale-105"
                        : "bg-neutral-900/90 text-gray-400 hover:bg-neutral-800 hover:text-white border border-neutral-800"
                    }`}
                  >
                    {year}
                  </button>
                ))}
              </div>
            </div>

            {/* --- GRID OF PAST EVENTS CARDS --- */}
            <div className="w-full min-h-[30vh]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedYear}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 max-w-6xl mx-auto"
                >
                  {filteredEvents.length > 0 ? (
                    filteredEvents.map((event, index) => (
                      <motion.div
                        key={event.id || index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.08 }}
                        className="w-full flex justify-center"
                      >
                        <Link href={`/events/${event.id}`} tabIndex={0} aria-label={`View details for ${event.title}`} className="w-full">
                          <SciFiCard
                            title={event.title}
                            category={event.category}
                            date={event.date}
                            bgImageSrc={event.image}
                            themeColor={getThemeColor(index)}
                          />
                        </Link>
                      </motion.div>
                    ))
                  ) : (
                    <div className="col-span-full py-16 flex flex-col items-center justify-center text-gray-500 border border-dashed border-neutral-800 rounded-2xl bg-neutral-900/20 mx-2">
                      <p className="font-mono text-sm sm:text-base text-center px-4">NO SIGNAL DETECTED FOR {selectedYear}</p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </section>

          {/* =================================================== */}
          {/* --- EVENT HIGHLIGHTS CAROUSEL --- */}
          {/* =================================================== */}
          <section className="flex flex-col items-center justify-center pt-8 border-t border-neutral-800/60">
            <div className="flex items-center justify-center gap-3 mb-10 sm:mb-14">
              <span className="text-2xl sm:text-3xl font-mono font-black text-[#EA4335] opacity-70 select-none">&lt;</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Event Highlights
              </h2>
              <span className="text-2xl sm:text-3xl font-mono font-black text-[#4285F4] opacity-70 select-none">&lt;</span>
            </div>
            <Carousel images={photos} />
          </section>

        </div>
      </div>
    </main>
  );
}