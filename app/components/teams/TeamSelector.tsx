"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useGlitch } from "react-powerglitch";
import ProfileCard from "./ProfileCard";

interface TeamMember {
  image: string;
  name: string;
  position: string;
  category?: string;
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
        className={`absolute top-0 left-0 z-0 text-[#38bdf8] opacity-70 pointer-events-none transition-transform duration-75 ${
          isGlitching ? "translate-x-[2.5px] -translate-y-[1px] opacity-90" : "group-hover:translate-x-[2px]"
        }`}
      >
        {displayText}
      </span>

      {/* Deep Blue Glitch Layer */}
      <span
        aria-hidden="true"
        className={`absolute top-0 left-0 z-0 text-[#1d4ed8] opacity-70 pointer-events-none transition-transform duration-75 ${
          isGlitching ? "-translate-x-[2.5px] translate-y-[1px] opacity-90" : "group-hover:-translate-x-[2px]"
        }`}
      >
        {displayText}
      </span>
    </span>
  );
};

const TeamSelector: React.FC = () => {
  const glitch = useGlitch({
    timing: {
      duration: 3950,
    },
    shake: false,
  });
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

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

  // Year order for sorting
  const yearOrder = { "Year 4": 1, "Year 3": 2, "Year 2": 3, "Year 1": 4 };

  const sortedTeamMembers = [...teamMembers].sort(
    (a, b) =>
      (yearOrder[a.year as keyof typeof yearOrder] || 5) -
      (yearOrder[b.year as keyof typeof yearOrder] || 5)
  );

  return (
    <div className="bg-neutral-50 dark:bg-neutral-950 min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl sm:text-6xl font-extrabold text-center mb-4 tracking-tight">
          <span className="text-neutral-900 dark:text-white">Meet Our</span>{" "}
          <GlitchText text="Team" />
        </h1>
        <p className="text-center text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto mb-12 text-base sm:text-lg">
          "No wind moves a ship without someone reading the water.
          Meet the ones who keep this chapter on course."
        </p>

        {/* Team Members Display */}
        <div className="flex justify-center">
          {isLoading ? (
            <p className="text-center text-neutral-500 dark:text-neutral-400 text-lg">
              Loading team members...
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 w-full justify-items-center">
              {sortedTeamMembers.map((member, index) => (
                <div key={index} className="flex justify-center w-full">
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
                </div>
              ))}
            </div>
          )}
        </div>

        {/* No Results Message */}
        {!isLoading && sortedTeamMembers.length === 0 && (
          <p className="text-center text-neutral-500 dark:text-neutral-400 text-lg mt-6">
            No team members found.
          </p>
        )}
      </div>
    </div>
  );
};

export default TeamSelector;
