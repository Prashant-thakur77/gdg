"use client";

import React, { useState, useEffect, Suspense, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Code2, 
  Sparkles, 
  CheckCircle2, 
  Layers, 
  Filter,
  ArrowUpRight,
  Globe,
  Smartphone,
  BrainCircuit,
  Blocks,
  Palette,
  Binary,
  Megaphone,
  ShieldCheck,
  Video,
  Terminal,
  Activity,
  Zap
} from "lucide-react";
import SciFiProjectCard from "../components/SciFiCard";
import { BackgroundDecorativeCircles } from "../components/ui/backgroundss";
import Footer from "../components/footer";
import { projectsData, domainsData, type ProjectData, type DomainInfo } from "../data/projects-data";

const GOOGLE_COLORS = ["#4285F4", "#EA4335", "#FBBC05", "#34A853"];

// Highly Animated Minimalist Vector Domain Symbol Box
const DomainVisualSymbol: React.FC<{ domain: DomainInfo; index: number }> = ({ domain, index }) => {
  const getIcon = () => {
    switch (domain.iconType) {
      case "globe":
        return <Globe className="w-12 h-12 stroke-[1.5]" style={{ color: domain.accentColor }} />;
      case "smartphone":
        return <Smartphone className="w-12 h-12 stroke-[1.5]" style={{ color: domain.accentColor }} />;
      case "brain":
        return <BrainCircuit className="w-12 h-12 stroke-[1.5]" style={{ color: domain.accentColor }} />;
      case "blocks":
        return <Blocks className="w-12 h-12 stroke-[1.5]" style={{ color: domain.accentColor }} />;
      case "palette":
        return <Palette className="w-12 h-12 stroke-[1.5]" style={{ color: domain.accentColor }} />;
      case "code":
        return <Binary className="w-12 h-12 stroke-[1.5]" style={{ color: domain.accentColor }} />;
      case "megaphone":
        return <Megaphone className="w-12 h-12 stroke-[1.5]" style={{ color: domain.accentColor }} />;
      case "shield":
        return <ShieldCheck className="w-12 h-12 stroke-[1.5]" style={{ color: domain.accentColor }} />;
      case "video":
        return <Video className="w-12 h-12 stroke-[1.5]" style={{ color: domain.accentColor }} />;
      default:
        return <Code2 className="w-12 h-12 stroke-[1.5]" style={{ color: domain.accentColor }} />;
    }
  };

  return (
    <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-neutral-950 border border-border/80 dark:border-white/10 p-6 flex flex-col justify-between shadow-lg group-hover:border-[var(--accent-color)] transition-all duration-500">
      {/* Background Subtle Tech Matrix Grid */}
      <div 
        className="absolute inset-0 opacity-[0.08] dark:opacity-[0.14] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(${domain.accentColor} 1px, transparent 1px), linear-gradient(90deg, ${domain.accentColor} 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />

      {/* Dynamic Animated Ambient Radial Glows */}
      <motion.div
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.2, 0.45, 0.2]
        }}
        transition={{
          duration: 4 + (index % 3),
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute -right-10 -top-10 w-48 h-48 rounded-full blur-3xl pointer-events-none"
        style={{ backgroundColor: domain.accentColor }}
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.15, 0.35, 0.15]
        }}
        transition={{
          duration: 5 + (index % 2),
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute -left-10 -bottom-10 w-44 h-44 rounded-full blur-3xl pointer-events-none"
        style={{ backgroundColor: domain.accentColor }}
      />

      {/* Cyber Laser Sweep Effect on Hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />

      {/* Top Meta Bar */}
      <div className="relative z-10 flex items-center justify-between">
        <motion.span
          whileHover={{ scale: 1.05 }}
          className="text-[10px] font-mono tracking-[0.25em] uppercase font-bold px-2.5 py-1 rounded-md bg-white/[0.06] backdrop-blur-md border border-white/10 shadow-sm"
          style={{ color: domain.accentColor }}
        >
          SEC_0{index + 1}
        </motion.span>
        
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-black/50 border border-white/10 backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span 
              className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
              style={{ backgroundColor: domain.accentColor }}
            />
            <span 
              className="relative inline-flex rounded-full h-2 w-2"
              style={{ backgroundColor: domain.accentColor }}
            />
          </span>
          <span className="text-[9px] font-mono uppercase tracking-wider text-gray-300 font-semibold">
            LIVE_TRACK
          </span>
        </div>
      </div>

      {/* Center Minimalist Icon Symbol with Floating Animation */}
      <div className="relative z-10 flex items-center justify-center my-auto">
        <motion.div 
          animate={{
            y: [0, -6, 0],
          }}
          transition={{
            duration: 3.5 + (index % 3) * 0.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative p-5 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 shadow-2xl transition-all duration-500 group-hover:scale-115 group-hover:bg-white/[0.08]"
          style={{ 
            borderColor: `${domain.accentColor}44`,
            boxShadow: `0 0 25px ${domain.accentColor}22`
          }}
        >
          {/* Animated Glow Ring Behind Icon */}
          <div 
            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-500 -z-10"
            style={{ backgroundColor: `${domain.accentColor}33` }}
          />
          {getIcon()}
        </motion.div>
      </div>

      {/* Bottom Track Tagline & Arrow */}
      <div className="relative z-10 flex items-center justify-between pt-2 border-t border-white/10">
        <span className="text-xs font-mono font-medium text-gray-300 truncate max-w-[80%]">
          {domain.tagline}
        </span>
        <div className="w-6 h-6 rounded-full bg-white/[0.06] flex items-center justify-center text-gray-400 group-hover:text-white group-hover:bg-white/[0.15] group-hover:scale-110 transition-all">
          <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
      </div>
    </div>
  );
};

function ProjectsContent() {
  const [mounted, setMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>("All");
  const [isHovered, setIsHovered] = useState(false);

  const categories = [
    "All", 
    "Web Development", 
    "App Development", 
    "AI / ML", 
    "Blockchain", 
    "UI / UX", 
    "DSA", 
    "PR & Media", 
    "Cybersecurity",
    "Video Editing"
  ];

  // Auto advance carousel
  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      if (!selectedProject && !isHovered) {
        setActiveIndex((prev) => (prev + 1) % projectsData.length);
      }
    }, 4000);
    return () => clearInterval(interval);
  }, [selectedProject, isHovered]);

  // Handle ESC key for modal
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") {
      setSelectedProject(null);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  if (!mounted) return null;

  const filteredProjects = filterCategory === "All"
    ? projectsData
    : projectsData.filter((p) => {
        if (filterCategory === "AI / ML" || filterCategory === "AI/ML") return p.category.includes("AI") || p.category.includes("ML");
        if (filterCategory === "Blockchain") return p.category.includes("Blockchain") || p.category.includes("Web3");
        if (filterCategory === "Cybersecurity") return p.category.includes("Cybersec") || p.category.includes("IoT");
        if (filterCategory === "Web Development") return p.category.includes("Web") || p.techStack.includes("Next.js");
        if (filterCategory === "App Development") return p.category.includes("App");
        return p.category.toLowerCase().includes(filterCategory.toLowerCase());
      });

  return (
    <div className="relative min-h-screen bg-background text-foreground flex flex-col font-sans overflow-x-hidden transition-colors duration-300">
      {/* Ambient decorative elements */}
      <BackgroundDecorativeCircles />

      <div className="relative z-10 w-full pb-16">
        {/* ============================================================ */}
        {/* 1. HERO SECTION                                              */}
        {/* ============================================================ */}
        <section className="w-full pt-28 sm:pt-36 pb-8 px-4 flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 flex flex-col items-center max-w-4xl"
          >
            {/* Title with Developer Brackets */}
            <div className="relative group">
              <div className="flex items-center justify-center gap-2 sm:gap-4 md:gap-6">
                <span className="text-4xl sm:text-6xl md:text-7xl font-black text-[#4285F4] font-mono select-none">&lt;</span>
                <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter uppercase text-foreground drop-shadow-sm">
                  Projects
                </h1>
                <span className="text-4xl sm:text-6xl md:text-7xl font-black text-[#34A853] font-mono select-none">/&gt;</span>
              </div>

              {/* Multi-Color Gradient Beam */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="h-[2px] mt-4 bg-gradient-to-r from-transparent via-[#4285F4] to-transparent opacity-80"
              />
            </div>

            {/* Subtitle */}
            <p className="mt-4 sm:mt-6 text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed font-medium px-4">
              Where <span className="text-[#4285F4] font-semibold">Logic Meets Creativity</span>. Explore flagship innovations,
              autonomous robotics, <span className="text-[#EA4335] font-semibold">AI/ML intelligence</span>, 
              <span className="text-[#34A853] font-semibold"> Web3 protocols</span>, and digital tools built by developers at GDG NIT Hamirpur.
            </p>

            {/* Google Color Dots */}
            <div className="mt-6 flex gap-3">
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0 }} className="w-2.5 h-2.5 rounded-full bg-[#4285F4]" />
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0.2 }} className="w-2.5 h-2.5 rounded-full bg-[#EA4335]" />
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0.4 }} className="w-2.5 h-2.5 rounded-full bg-[#FBBC05]" />
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0.6 }} className="w-2.5 h-2.5 rounded-full bg-[#34A853]" />
            </div>
          </motion.div>
        </section>

        {/* ============================================================ */}
        {/* 2. 3D FEATURED SHOWCASE CAROUSEL                             */}
        {/* ============================================================ */}
        <section 
          className="relative w-full py-8 flex flex-col items-center justify-center overflow-hidden"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="relative w-full max-w-6xl flex items-center justify-center h-[340px] sm:h-[430px] md:h-[520px]">
            {/* Left Button */}
            <button
              onClick={() => setActiveIndex((prev) => (prev - 1 + projectsData.length) % projectsData.length)}
              className="absolute left-2 sm:left-6 md:left-10 z-50 p-3 sm:p-4 rounded-full bg-card/85 backdrop-blur-md border border-border text-foreground hover:bg-card hover:scale-110 shadow-xl transition-all"
              aria-label="Previous project"
            >
              <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>

            {/* Carousel Items */}
            <div className="flex items-center justify-center w-full relative h-full">
              {projectsData.map((project, index) => {
                let pos = index - activeIndex;
                const total = projectsData.length;
                if (pos > total / 2) pos -= total;
                if (pos < -total / 2) pos += total;

                const isCenter = pos === 0;
                const isVisible = Math.abs(pos) <= 1;

                return (
                  <motion.div
                    key={project.id}
                    initial={false}
                    animate={{
                      scale: isCenter ? 1.2 : 0.75,
                      x: pos * (typeof window !== "undefined" && window.innerWidth < 640 ? 250 : 450),
                      zIndex: isCenter ? 40 : 10,
                      opacity: isVisible ? (isCenter ? 1 : 0.4) : 0,
                    }}
                    transition={{ type: "spring", stiffness: 120, damping: 22 }}
                    className="absolute cursor-pointer"
                    onClick={() => (isCenter ? setSelectedProject(project) : setActiveIndex(index))}
                  >
                    <div className="w-[290px] sm:w-[400px] md:w-[500px]">
                      <SciFiProjectCard
                        title={project.title}
                        category={project.category}
                        logoSrc={project.thumbnail}
                        themeColor={project.themeColor || GOOGLE_COLORS[index % 4]}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Right Button */}
            <button
              onClick={() => setActiveIndex((prev) => (prev + 1) % projectsData.length)}
              className="absolute right-2 sm:right-6 md:right-10 z-50 p-3 sm:p-4 rounded-full bg-card/85 backdrop-blur-md border border-border text-foreground hover:bg-card hover:scale-110 shadow-xl transition-all"
              aria-label="Next project"
            >
              <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>
          </div>

          {/* Indicator Pills */}
          <div className="flex items-center gap-2 mt-4 z-20">
            {projectsData.map((project, idx) => (
              <button
                key={project.id}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeIndex === idx
                    ? "w-8 bg-[#4285F4]"
                    : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                }`}
                aria-label={`Go to project ${idx + 1}`}
              />
            ))}
          </div>
        </section>

        {/* ============================================================ */}
        {/* 3. ALL PROJECTS CATALOG & FILTER GRID                        */}
        {/* ============================================================ */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Layers className="w-5 h-5 text-[#4285F4]" />
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#4285F4]">
                  Project Catalog
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-foreground">
                All Projects
              </h2>
            </div>

            {/* Domain Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-hide max-w-full">
              <Filter className="w-4 h-4 text-muted-foreground mr-1 shrink-0" />
              {categories.map((cat) => {
                const isActive = filterCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold transition-all whitespace-nowrap ${
                      isActive
                        ? "bg-[#4285F4] text-white shadow-md shadow-blue-500/20"
                        : "bg-muted/70 text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Full-Image Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                onClick={() => setSelectedProject(project)}
                className="group relative rounded-3xl border border-border/80 dark:border-white/10 bg-card/70 backdrop-blur-md overflow-hidden hover:border-[#4285F4]/50 hover:shadow-2xl transition-all duration-400 cursor-pointer flex flex-col"
              >
                {/* Full-Bleed Image Container with Backdrop Glow */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-950/80 p-2.5">
                  <div 
                    className="absolute inset-0 bg-cover bg-center opacity-25 blur-xl scale-110 group-hover:scale-125 transition-transform duration-700"
                    style={{ backgroundImage: `url(${project.thumbnail})` }}
                  />
                  <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-inner flex items-center justify-center bg-black/40">
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover sm:object-contain object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  
                  {/* Category Pill Tag */}
                  <span
                    className="absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase bg-black/80 backdrop-blur-md text-white border border-white/10 shadow-md"
                  >
                    {project.category}
                  </span>
                </div>

                {/* Content Section */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-2xl font-black tracking-tight text-foreground group-hover:text-[#4285F4] transition-colors mb-2">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  {/* Tech Stack Chips */}
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-muted text-muted-foreground font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 4 && (
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-muted text-muted-foreground">
                          +{project.techStack.length - 4} more
                        </span>
                      )}
                    </div>

                    <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-[#4285F4] group-hover:translate-x-1 transition-transform">
                      <span>View Specifications</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ============================================================ */}
        {/* 4. INNOVATION DISCOVERY HUB (ALL 9 DOMAINS)                  */}
        {/* ============================================================ */}
        <section className="relative w-full py-16 bg-muted/20 border-t border-border/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <header className="space-y-4 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <Code2 className="w-5 h-5 text-[#EA4335]" />
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#EA4335]">
                  Domain Tracks
                </span>
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter italic text-foreground">
                Innovation Discovery Hub
              </h2>
              <p className="text-muted-foreground font-mono text-xs sm:text-sm uppercase tracking-widest max-w-2xl">
                The 9 core technical and creative tracks powering GDG NIT Hamirpur.
              </p>
            </header>

            {/* Highly Animated 9 Domains Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {domainsData.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                  className="flex flex-col space-y-5 group rounded-3xl p-6 border border-border/70 bg-card/60 backdrop-blur-xl hover:border-[var(--accent-color)] hover:shadow-2xl transition-all duration-400 cursor-default"
                  style={{ ["--accent-color" as any]: item.accentColor }}
                >
                  {/* Highly Animated Vector Cyber Box Symbol */}
                  <DomainVisualSymbol domain={item} index={i} />

                  <div className="space-y-3">
                    <h3 className="text-2xl font-black uppercase tracking-tight text-foreground group-hover:text-[var(--accent-color)] transition-colors flex items-center justify-between">
                      <span>{item.domain}</span>
                      <Sparkles className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-[var(--accent-color)]" />
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>

                    {/* Skill Badges with Hover Spring */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {item.skills.map((skill) => (
                        <motion.span
                          key={skill}
                          whileHover={{ scale: 1.08, y: -2 }}
                          className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-mono font-medium bg-muted/80 text-foreground border border-border/50 transition-colors hover:border-[var(--accent-color)] hover:text-[var(--accent-color)] cursor-pointer"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>

                    {/* Animated Progress Beam */}
                    <motion.div
                      whileInView={{ width: [0, 70] }}
                      transition={{ duration: 0.8 }}
                      className="h-1 rounded-full mt-3 group-hover:w-full transition-all duration-500"
                      style={{ backgroundColor: item.accentColor }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ============================================================ */}
      {/* 5. INTERACTIVE PROJECT DETAIL MODAL                          */}
      {/* ============================================================ */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
              className="w-full max-w-5xl max-h-[92vh] flex flex-col md:flex-row overflow-hidden rounded-[32px] border border-border shadow-2xl bg-card relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-background/90 hover:bg-background text-foreground border border-border shadow-md transition-all cursor-pointer"
                aria-label="Close details modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* LEFT COLUMN: Visual Media Presentation */}
              <div className="w-full md:w-5/12 h-64 md:h-auto relative bg-neutral-950 flex-shrink-0 border-b md:border-b-0 md:border-r border-border overflow-hidden flex items-center justify-center p-4">
                <div 
                  className="absolute inset-0 bg-cover bg-center opacity-30 blur-xl scale-125"
                  style={{ backgroundImage: `url(${selectedProject.thumbnail})` }}
                />
                <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center bg-black/40">
                  <img
                    src={selectedProject.thumbnail}
                    alt={selectedProject.title}
                    className="w-full h-full object-contain p-2"
                  />
                </div>
                
                {/* Category Pill Tag */}
                <div className="absolute bottom-4 left-4 z-10">
                  <span
                    className="inline-block px-3 py-1 rounded-full text-xs font-mono font-bold tracking-widest uppercase bg-black/85 backdrop-blur-md text-white border border-white/10"
                  >
                    {selectedProject.category}
                  </span>
                </div>
              </div>

              {/* RIGHT COLUMN: Full Project Specifications */}
              <div className="w-full md:w-7/12 p-6 sm:p-8 md:p-10 flex flex-col overflow-y-auto max-h-[60vh] md:max-h-[85vh]">
                {/* Header */}
                <div className="mb-6 pr-8">
                  <h2
                    className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight mb-2"
                    style={{ color: selectedProject.themeColor }}
                  >
                    {selectedProject.title}
                  </h2>
                  <p className="text-sm sm:text-base font-medium text-muted-foreground leading-snug">
                    {selectedProject.tagline}
                  </p>
                </div>

                {/* Key Highlights */}
                {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                  <div className="mb-6 p-4 rounded-2xl bg-muted/50 border border-border">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-foreground mb-3 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#FBBC05]" /> Key Highlights
                    </h3>
                    <ul className="space-y-2">
                      {selectedProject.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-foreground/85 leading-relaxed">
                          <CheckCircle2 className="w-4 h-4 text-[#34A853] shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Description Body */}
                <div className="mb-6 space-y-3">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-foreground">
                    Project Overview & Architecture
                  </h3>
                  <div className="text-xs sm:text-sm text-muted-foreground whitespace-pre-line leading-relaxed">
                    {selectedProject.description}
                  </div>
                </div>

                {/* Tech Stack Tags */}
                <div className="mt-auto pt-6 border-t border-border">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground mb-3">
                    Technologies & Frameworks
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg text-xs font-mono font-semibold bg-muted text-foreground border border-border/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <Suspense fallback={<div className="bg-background min-h-screen" />}>
      <ProjectsContent />
    </Suspense>
  );
}