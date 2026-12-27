"use client";

import type React from "react";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRightLeft, RotateCcw } from "lucide-react";
import { FaLinkedinIn, FaInstagram, FaXTwitter, FaGithub } from "react-icons/fa6";

export interface ProfileCardProps {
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
  index?: number;
}

const GOOGLE_DOT_COLORS = [
  "bg-[#4285F4]", // Blue
  "bg-[#EA4335]", // Red
  "bg-[#FBBC05]", // Yellow
  "bg-[#34A853]", // Green
];

const GOOGLE_ROLE_COLORS = [
  "text-[#4285F4]", // Blue
  "text-[#EA4335]", // Red
  "text-[#FBBC05]", // Yellow
  "text-[#34A853]", // Green
];

const formatUrl = (url?: string) => {
  if (!url) return undefined;
  const trimmed = url.trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
};

const ProfileCard: React.FC<ProfileCardProps> = ({
  image,
  name,
  position,
  category,
  year,
  description,
  github,
  linkedin,
  instagram,
  x,
  index = 0,
}) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const dotColor = GOOGLE_DOT_COLORS[index % GOOGLE_DOT_COLORS.length];
  const roleColor = GOOGLE_ROLE_COLORS[index % GOOGLE_ROLE_COLORS.length];

  const linkedinUrl = formatUrl(linkedin);
  const instagramUrl = formatUrl(instagram);
  const githubUrl = formatUrl(github);

  const toggleFlip = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setIsFlipped((prev) => !prev);
  };

  return (
    <div
      className="relative w-full max-w-[190px] h-[270px] sm:max-w-[250px] sm:h-[380px] select-none cursor-pointer"
      style={{ perspective: "1000px" }}
      onClick={() => setIsFlipped((prev) => !prev)}
    >
      <motion.div
        className="relative w-full h-full rounded-2xl shadow-md hover:shadow-xl"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        {/* ================= FRONT SIDE ================= */}
        <div
          className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden border border-white/10 bg-neutral-900 flex flex-col justify-between p-4"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(0deg)",
            pointerEvents: isFlipped ? "none" : "auto",
          }}
        >
          {/* Background Photo */}
          {image ? (
            <img
              src={image}
              alt={name}
              className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none"
            />
          ) : (
            <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-neutral-800 to-neutral-950 flex items-center justify-center text-neutral-600 text-5xl font-black pointer-events-none">
              {name.charAt(0)}
            </div>
          )}

          {/* Gradients for readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/90 pointer-events-none" />

          {/* Top Row: Colored Dot + Flip Button */}
          <div className="relative z-10 flex items-center justify-between w-full">
            <span className={`w-2.5 h-2.5 rounded-full ${dotColor} shadow-md ring-2 ring-black/40`} />
            <button
              type="button"
              onClick={toggleFlip}
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-black/60 hover:bg-black/90 text-white backdrop-blur-md border border-white/20 transition-all shadow-sm cursor-pointer"
            >
              <ArrowRightLeft className="w-2.5 h-2.5 text-white/80" />
              <span>flip</span>
            </button>
          </div>

          {/* Bottom Row: Name, Role & Description */}
          <div className="relative z-10 text-left pointer-events-none">
            <h2 className="text-base sm:text-xl font-black text-white tracking-tight leading-tight drop-shadow-sm">
              {name}
            </h2>
            <p className={`text-[11px] sm:text-xs font-semibold ${roleColor} mt-0.5 drop-shadow-sm`}>
              {position || category || (year ? `${year} Member` : "Core Team Member")}
            </p>
            {description && (
              <p className="text-[11px] text-white/70 mt-1 line-clamp-2 leading-tight">
                {description}
              </p>
            )}
          </div>
        </div>

        {/* ================= BACK SIDE ================= */}
        <div
          className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden border border-white/10 bg-neutral-950 flex flex-col justify-between p-4"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            pointerEvents: isFlipped ? "auto" : "none",
          }}
        >
          {/* Blurred Background Image */}
          {isFlipped && image && (
            <img
              src={image}
              alt={name}
              className="absolute inset-0 w-full h-full object-cover blur-md scale-105 pointer-events-none opacity-40"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/90 via-neutral-950/95 to-black pointer-events-none" />

          {/* Top Row: Colored Dot + Flip Button */}
          <div className="relative z-10 flex items-center justify-between w-full">
            <span className={`w-2.5 h-2.5 rounded-full ${dotColor} shadow-md ring-2 ring-black/40`} />
            <button
              type="button"
              onClick={toggleFlip}
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/15 hover:bg-white/30 text-white backdrop-blur-md border border-white/20 transition-all shadow-sm cursor-pointer"
            >
              <ArrowRightLeft className="w-2.5 h-2.5 text-white/80" />
              <span>flip</span>
            </button>
          </div>

          {/* Center Info: Round Avatar + Name + Position + Social Tiles */}
          <div className="relative z-10 flex flex-col items-center justify-center my-auto text-center px-1">
            {/* Small circular avatar */}
            <div className="relative w-12 h-12 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-red-500/80 shadow-lg mb-2 bg-neutral-800 pointer-events-none">
              {image ? (
                <img src={image} alt={name} className="w-full h-full object-cover object-top" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white text-xl font-bold">
                  {name.charAt(0)}
                </div>
              )}
            </div>

            <h3 className="text-base sm:text-lg font-black text-white tracking-tight leading-tight mb-0.5 pointer-events-none">
              {name}
            </h3>
            <p className="text-[11px] font-semibold text-red-400 mb-3 sm:mb-4 pointer-events-none">
              {position || category || "Core Team"}
            </p>

            {/* Social Media Tiles */}
            <div className="flex items-center justify-center gap-2 sm:gap-2.5 w-full">
              {/* GitHub */}
              {githubUrl ? (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-white bg-neutral-900 border border-white/20 hover:border-white/50 hover:scale-110 shadow-md shadow-black/50 transition-all cursor-pointer"
                  title="GitHub"
                >
                  <FaGithub className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </a>
              ) : (
                <div
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-white bg-neutral-900 border border-white/20 shadow-md shadow-black/50 opacity-90 cursor-default"
                  title="GitHub"
                  onClick={(e) => e.stopPropagation()}
                >
                  <FaGithub className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
              )}

              {/* LinkedIn */}
              {linkedinUrl ? (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-white bg-[#0A66C2] hover:scale-110 shadow-md shadow-blue-600/30 transition-transform cursor-pointer"
                  title="LinkedIn"
                >
                  <FaLinkedinIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </a>
              ) : (
                <div
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-white bg-[#0A66C2] shadow-md shadow-blue-600/20 opacity-90 cursor-default"
                  title="LinkedIn"
                  onClick={(e) => e.stopPropagation()}
                >
                  <FaLinkedinIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
              )}

              {/* Instagram */}
              {instagramUrl ? (
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-white bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] hover:scale-110 shadow-md shadow-pink-600/30 transition-transform cursor-pointer"
                  title="Instagram"
                >
                  <FaInstagram className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </a>
              ) : (
                <div
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-white bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] shadow-md shadow-pink-600/20 opacity-90 cursor-default"
                  title="Instagram"
                  onClick={(e) => e.stopPropagation()}
                >
                  <FaInstagram className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
              )}
            </div>
          </div>

          {/* Bottom Row: Tap to flip back */}
          <div className="relative z-10 flex justify-center w-full">
            <button
              type="button"
              onClick={toggleFlip}
              className="flex items-center gap-1 text-[11px] text-white/60 hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>tap to flip back</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProfileCard;
