"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProfileCard from "./ProfileCard";


interface TeamMember {
  image: string;
  name: string;
  position: string;
  category?: string;
  skills?: string;
  year?: string;
  description?: string;
  github?: string;
  linkedin?: string;
  instagram?: string;
  x?: string;
  twitter?: string;
}

const GlitchText: React.FC<{ text: string }> = ({ text }) => {
  const [displayText, setDisplayText] = useState(text);
  const [isGlitching, setIsGlitching] = useState(false);
  const chars = "!@#$%^&*()_+-=[]{}|;:,.<>/?0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  const triggerGlitch = () => {
    let iteration = 0;
    setIsGlitching(true);
    const interval = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((char, index) => {
            if (index < iteration) return text[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );

      if (iteration >= text.length) {
        clearInterval(interval);
        setIsGlitching(false);
      }
      iteration += 1 / 3;
    }, 40);
  };

  // Run only once after page loads
  useEffect(() => {
    triggerGlitch();
  }, [text]);

  return (
    <span
      onMouseEnter={triggerGlitch}
      className="relative inline-block cursor-pointer select-none group font-black"
    >
      {/* Main Text in Pure Google Blue */}
      <span className="relative z-10 text-[#4285F4] drop-shadow-[0_0_15px_rgba(66,133,244,0.4)]">
        {displayText}
      </span>

      {/* Cyan/Light Blue Glitch Layer */}
      <span
        aria-hidden="true"
        className={`absolute top-0 left-0 z-0 text-[#38bdf8] opacity-70 pointer-events-none transition-transform duration-75 ${isGlitching ? "translate-x-[2.5px] -translate-y-[1px] opacity-90" : "group-hover:translate-x-[2px]"
          }`}
      >
        {displayText}
      </span>

      {/* Deep Blue Glitch Layer */}
      <span
        aria-hidden="true"
        className={`absolute top-0 left-0 z-0 text-[#1d4ed8] opacity-70 pointer-events-none transition-transform duration-75 ${isGlitching ? "-translate-x-[2.5px] translate-y-[1px] opacity-90" : "group-hover:-translate-x-[2px]"
          }`}
      >
        {displayText}
      </span>
    </span>
  );
};

const CATEGORIES = [
  { id: "Leadership", label: "Leadership", icon: "⭐" },
  { id: "Executives", label: "Executives", icon: "👥" },
  { id: "Volunteers", label: "Volunteers", icon: "🤝" }
];

const TeamSelector: React.FC = () => {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [activeCategory, setActiveCategory] = useState("Leadership");

  // Fetch team data from JSON file
  useEffect(() => {
    const fetchTeamData = async () => {
      try {
        const response = await fetch('/assets/team-data.json');
        const data = await response.json();
        setTeamMembers(data.teamMembers);
      } catch (error) {
        console.error('Error fetching team data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTeamData();
  }, []);

  // Role hierarchy for sorting under Leadership
  const getLeadershipRank = (position?: string) => {
    const pos = (position || "").toLowerCase();
    if (pos.includes("organizer") || pos.includes("organiser")) return 1;
    if (pos.includes("co-lead")) return 2;
    if (pos.includes("lead")) return 3;
    if (pos.includes("core member")) return 4;
    return 5;
  };

  // Year order for sorting within the same tier
  const yearOrder = { "4th Year": 1, "3rd Year": 2, "2nd Year": 3, "1st Year": 4 };

  const sortedTeamMembers = [...teamMembers].sort((a, b) => {
    const rankDiff = getLeadershipRank(a.position) - getLeadershipRank(b.position);
    if (rankDiff !== 0) return rankDiff;

    return (
      (yearOrder[a.year as keyof typeof yearOrder] || 5) -
      (yearOrder[b.year as keyof typeof yearOrder] || 5)
    );
  });

  const filteredMembers = sortedTeamMembers
    .filter((member) => {
      if (member.category === activeCategory) return true;

      // Fallback logic for when JSON categories are empty:
      if (!member.category || member.category === "") {
        const pos = member.position?.toLowerCase() || "";
        if (activeCategory === "Leadership") {
          if (pos.includes("lead") && !pos.includes("executive")) return true;
        }
        if (activeCategory === "Executives") {
          if (pos.includes("executive")) return true;
        }
        if (activeCategory === "Volunteers") {
          if (pos.includes("volunteer")) return true;
        }
      }

      return false;
    })
    .sort((a, b) => {
      if (activeCategory === "Executives" || activeCategory === "Volunteers") {
        return a.name.localeCompare(b.name, undefined, { sensitivity: "base" });
      }
      return 0;
    });

  const leadershipSections =
    activeCategory === "Leadership"
      ? [
          {
            title: "Organisers",
            members: filteredMembers.filter(
              (m) => getLeadershipRank(m.position) === 1
            ),
          },
          {
            title: "Position Holders",
            members: filteredMembers.filter((m) => {
              const rank = getLeadershipRank(m.position);
              return rank === 2 || rank === 3;
            }),
          },
          {
            title: "Core Members",
            members: filteredMembers.filter(
              (m) => getLeadershipRank(m.position) === 4
            ),
          },
        ].filter((section) => section.members.length > 0)
      : [];

  const renderMemberCard = (member: TeamMember, index: number) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.25, ease: "easeOut", delay: Math.min(index * 0.03, 0.25) }}
      key={`${member.name}-${member.position}`}
      className="flex justify-center shrink-0 w-full sm:w-[250px]"
    >
      <ProfileCard
        image={member.image}
        name={member.name}
        position={member.position}
        category={member.category}
        year={member.year}
        description={member.description}
        github={member.github}
        linkedin={member.linkedin}
        instagram={member.instagram}
        x={member.x || member.twitter}
        index={index}
      />
    </motion.div>
  );

  const safeMembers = [...sortedTeamMembers, ...sortedTeamMembers, ...sortedTeamMembers, ...sortedTeamMembers];

  return (
    <div className="bg-neutral-50 dark:bg-neutral-950 min-h-screen pt-48 sm:pt-56 pb-16 px-4 sm:px-6 lg:px-8 relative">
      {/* Animated Background - GPU Accelerated CSS Marquee */}
      {safeMembers.length > 0 && (
        <>
          <style>{`
            @keyframes marquee-up {
              0% { transform: translateY(0); }
              100% { transform: translateY(-50%); }
            }
            @keyframes marquee-down {
              0% { transform: translateY(-50%); }
              100% { transform: translateY(0); }
            }
            .animate-marquee-up { animation: marquee-up linear infinite; }
            .animate-marquee-down { animation: marquee-down linear infinite; }
          `}</style>
          <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden opacity-10 dark:opacity-[0.05] flex gap-4 md:gap-8 justify-center min-w-[150vw] xl:min-w-[120vw] left-1/2 -translate-x-1/2 h-full">
            {Array.from({ length: 12 }).map((_, colIndex) => {
              const reverse = colIndex % 2 !== 0;
              const speed = 25 + (colIndex % 4) * 10;
              const mtClass = ["mt-0", "mt-12", "mt-24", "mt-8"][colIndex % 4];
              const sliceStart = (colIndex * 10) % Math.max(1, safeMembers.length - 10);
              const sliceEnd = sliceStart + 10;
              const columnImages = safeMembers.slice(sliceStart, sliceEnd);
              const duplicatedImages = [...columnImages, ...columnImages];

              return (
                <div key={colIndex} className={`w-[120px] md:w-[180px] shrink-0 ${mtClass}`}>
                  <div
                    className={`flex flex-col gap-4 md:gap-8 h-max ${reverse ? 'animate-marquee-down' : 'animate-marquee-up'}`}
                    style={{ animationDuration: `${speed}s`, willChange: "transform" }}
                  >
                    {duplicatedImages.map((m, i) => (
                      <img
                        key={`${colIndex}-${i}`}
                        src={m.image}
                        alt=""
                        loading="lazy"
                        className="w-full h-[120px] md:h-[180px] shrink-0 object-cover rounded-xl pointer-events-none"
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      <div className="max-w-7xl mx-auto relative z-10">
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold text-center mb-8 tracking-tight">
          <span className="text-neutral-900 dark:text-white">Meet Our</span>{" "}
          <GlitchText text="Team" />
        </h1>

        <p className="text-center text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto mb-12 text-base sm:text-lg">
          "No wind moves a ship without someone reading the water.
          Meet the ones who keep this chapter on course."
        </p>
        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${isActive
                  ? "bg-[#4285F4] text-white shadow-[0_0_15px_rgba(66,133,244,0.4)] border border-[#4285F4]"
                  : "bg-white dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-600"
                  }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Team Members Display */}
        <div className="flex justify-center min-h-[400px]">
          {isLoading ? (
            <p className="text-center text-neutral-500 dark:text-neutral-400 text-lg">
              Loading team members...
            </p>
          ) : activeCategory === "Leadership" ? (
            <div className="w-full space-y-16">
              {leadershipSections.map((section) => (
                <section key={section.title} className="w-full">
                  <div className="mb-8 text-center">
                    <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
                      {section.title}
                    </h2>
                    <div className="mx-auto mt-2.5 h-1 w-16 rounded-full bg-[#4285F4]" />
                  </div>
                  <motion.div className="flex flex-wrap justify-center w-full gap-6 sm:gap-8 lg:gap-10">
                    <AnimatePresence mode="popLayout">
                      {section.members.map((member, index) =>
                        renderMemberCard(member, index)
                      )}
                    </AnimatePresence>
                  </motion.div>
                </section>
              ))}
            </div>
          ) : (
            <motion.div className="flex flex-wrap justify-center w-full gap-6 sm:gap-8 lg:gap-10">
              <AnimatePresence mode="popLayout">
                {filteredMembers.map((member, index) =>
                  renderMemberCard(member, index)
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </div>

        {/* No Results Message */}
        {!isLoading && filteredMembers.length === 0 && (
          <div className="text-center mt-12">
            <p className="text-neutral-500 dark:text-neutral-400 text-lg">
              No team members found for this category.
            </p>
            <p className="text-neutral-400 dark:text-neutral-500 text-sm mt-2">
              (Update public/assets/team-data.json with correct categories)
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeamSelector;
