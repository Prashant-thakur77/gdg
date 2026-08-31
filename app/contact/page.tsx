"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Mail, 
  MapPin, 
  Check, 
  Copy, 
  ExternalLink, 
  Sparkles, 
  HelpCircle, 
  ChevronDown, 
  Building2, 
  Share2, 
  Compass, 
  Users 
} from "lucide-react";
import { 
  IconBrandGithub, 
  IconBrandInstagram, 
  IconBrandLinkedin, 
  IconBrandTwitter 
} from "@tabler/icons-react";
import toast from "react-hot-toast";
import { NeuralBackground } from "../components/NeuralBackground-Blue";
import { BackgroundDecorativeCircles } from "../components/ui/backgroundss";
import { BorderBeam } from "../components/ui/border-beam";
import Footer from "../components/footer";
import { appConfig, orgConfig } from "../project.config";
import { cn } from "@/lib/utils";

const contactCards = [
  {
    title: "Official Email",
    value: appConfig.clubEmail,
    description: "For official queries, sponsorships, and partnerships",
    icon: Mail,
    color: "#4285F4",
    hoverBg: "hover:bg-[#4285F4] hover:text-white hover:shadow-lg hover:shadow-[#4285F4]/30",
    actionType: "email",
    actionLink: `mailto:${appConfig.clubEmail}`,
    copyable: true,
  },
  {
    title: "Our Campus",
    value: "NIT Hamirpur, HP",
    description: `${orgConfig.location.address.streetAddress}, ${orgConfig.location.address.addressLocality}, ${orgConfig.location.address.addressRegion} - ${orgConfig.location.address.postalCode}`,
    icon: MapPin,
    color: "#EA4335",
    hoverBg: "hover:bg-[#EA4335] hover:text-white hover:shadow-lg hover:shadow-[#EA4335]/30",
    actionType: "map",
    actionLink: "https://maps.google.com/?q=National+Institute+of+Technology+Hamirpur",
    copyable: false,
  },
  {
    title: "Community Socials",
    value: "@nith_gdgl",
    description: "Follow us for event announcements, workshops & updates",
    icon: Share2,
    color: "#FBBC04",
    hoverBg: "hover:bg-[#FBBC04] hover:text-slate-900 hover:shadow-lg hover:shadow-[#FBBC04]/30",
    actionType: "socials",
    copyable: false,
  },
  {
    title: "Direct Helpline",
    value: "+91 70181 33694",
    description: "Connect with our student organizers & coordinators",
    icon: Building2,
    color: "#34A853",
    hoverBg: "hover:bg-[#34A853] hover:text-white hover:shadow-lg hover:shadow-[#34A853]/30",
    actionType: "phone",
    actionLink: "tel:+917018133694",
    copyable: true,
  },
];

const socialChannels = [
  {
    name: "Instagram",
    handle: "@nith_gdgl",
    link: "https://www.instagram.com/nith_gdgl?igsh=MXNkODU4bGh1eGo1NQ==",
    description: "Behind-the-scenes, event recaps, reels & community stories",
    icon: IconBrandInstagram,
    color: "#E4405F",
    hoverBorder: "hover:border-[#E4405F]/50 hover:shadow-lg hover:shadow-[#E4405F]/15",
    hoverText: "group-hover/item:text-[#E4405F]",
    badge: "Community",
  },
  {
    name: "LinkedIn",
    handle: "dsc-nit-hamirpur",
    link: "https://www.linkedin.com/company/dsc-nit-hamirpur/",
    description: "Professional updates, speaker announcements & alumni network",
    icon: IconBrandLinkedin,
    color: "#0A66C2",
    hoverBorder: "hover:border-[#0A66C2]/50 hover:shadow-lg hover:shadow-[#0A66C2]/15",
    hoverText: "group-hover/item:text-[#0A66C2]",
    badge: "Networking",
  },
  {
    name: "GitHub",
    handle: "GDSC-NITH",
    link: appConfig.socialLinks.github,
    description: "Open-source projects, workshop repositories & templates",
    icon: IconBrandGithub,
    color: "#4285F4",
    hoverBorder: "hover:border-[#4285F4]/50 hover:shadow-lg hover:shadow-[#4285F4]/15",
    hoverText: "group-hover/item:text-[#4285F4]",
    badge: "Open Source",
  },
  {
    name: "Twitter / X",
    handle: "@gdsc_nith",
    link: appConfig.socialLinks.twitter,
    description: "Tech news, live event threads & developer spotlights",
    icon: IconBrandTwitter,
    color: "#1DA1F2",
    hoverBorder: "hover:border-[#1DA1F2]/50 hover:shadow-lg hover:shadow-[#1DA1F2]/15",
    hoverText: "group-hover/item:text-[#1DA1F2]",
    badge: "Updates",
  },
];

const faqs = [
  {
    question: "How can I join GDG NIT Hamirpur?",
    answer: "We conduct annual recruitment and orientation drives for students of NIT Hamirpur. Keep an eye on our announcements and socials for upcoming recruitment dates and registration details.",
  },
  {
    question: "Can companies or alumni collaborate on workshops and hackathons?",
    answer: "Absolutely! We welcome guest speakers, tech mentors, and sponsors for our annual hackathons (like Abyss) and technical masterclasses. Reach out to us via email at gdscnith@gmail.com.",
  },
  {
    question: "Are GDG NITH events open to all students and colleges?",
    answer: "Yes, our flagship hackathons, webinars, and open-source events welcome participants from colleges across the nation. Specific internal workshops are tailored for NITH students.",
  },
  {
    question: "Where can I access slides and source code for past events?",
    answer: "All project repositories, workshop materials, and templates are open-sourced on our official GitHub organization at github.com/GDSC-NITH.",
  },
];

export default function ContactPage() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const handleCopy = (text: string, key: string, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    toast.success(`Copied ${text} to clipboard!`, {
      style: {
        background: "#0a0a0f",
        color: "#fff",
        border: "1px solid rgba(255,255,255,0.1)",
      },
      iconTheme: {
        primary: "#4285F4",
        secondary: "#fff",
      },
    });
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <main className="relative min-h-screen bg-slate-50 dark:bg-[#0a0a0f] text-slate-900 dark:text-white transition-colors duration-300 overflow-hidden flex flex-col justify-between">
      {/* Background Neural Canvas */}
      <NeuralBackground />

      <div className="relative z-10 flex-1 pointer-events-auto">
        {/* Background Decorative Circles (Pointer Events None) */}
        <div className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-20 z-0">
          <BackgroundDecorativeCircles />
        </div>

        {/* Ambient Glow (Pointer Events None) */}
        <div className="absolute top-36 left-1/2 -translate-x-1/2 w-[85%] sm:w-[70%] h-[250px] bg-gradient-to-r from-[#4285F4]/15 via-[#EA4335]/15 to-[#34A853]/15 blur-[110px] rounded-full pointer-events-none z-0" />

        {/* --- HERO HEADER --- */}
        <div className="relative z-10 w-full pt-36 sm:pt-44 pb-12 sm:pb-16 px-4 flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center max-w-3xl"
          >
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4285F4]/10 dark:bg-[#4285F4]/20 border border-[#4285F4]/20 text-[#4285F4] text-sm font-medium mb-6 backdrop-blur-md">
              <Sparkles className="w-4 h-4" />
              <span>Let&apos;s Build Together</span>
            </div>

            {/* Title with Developer Brackets */}
            <div className="relative group">
              <div className="flex items-center justify-center gap-2 sm:gap-4 md:gap-6">
                <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-[#4285F4] to-blue-700 opacity-70 font-mono select-none">&lt;</span>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 dark:text-white drop-shadow-sm dark:drop-shadow-[0_0_35px_rgba(255,255,255,0.15)]">
                  Contact Us
                </h1>
                <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-[#34A853] to-green-700 opacity-70 font-mono select-none">/&gt;</span>
              </div>

              {/* Decorative Gradient Beam */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="h-[1.5px] mt-3 sm:mt-4 bg-gradient-to-r from-transparent via-[#4285F4] to-transparent opacity-70"
              />
            </div>

            {/* Subtitle */}
            <p className="mt-4 sm:mt-6 text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed font-normal">
              Have questions, ideas for collaboration, or want to connect with our chapter? Reach out to the
              <span className="text-[#4285F4] font-semibold mx-1">Google Developer Groups</span>
              team at NIT Hamirpur.
            </p>

            {/* Google Accent Dots */}
            <div className="mt-5 flex gap-2.5">
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0 }} className="w-2 h-2 rounded-full bg-[#4285F4]" />
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0.2 }} className="w-2 h-2 rounded-full bg-[#EA4335]" />
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0.4 }} className="w-2 h-2 rounded-full bg-[#FBBC04]" />
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0.6 }} className="w-2 h-2 rounded-full bg-[#34A853]" />
            </div>
          </motion.div>
        </div>

        {/* --- CONTENT CONTAINER --- */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          
          {/* Quick Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
            {contactCards.map((card, idx) => {
              const IconComp = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="group relative rounded-2xl p-6 bg-white/80 dark:bg-neutral-900/70 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/25 transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 flex flex-col justify-between z-10 pointer-events-auto"
                >
                  <div>
                    {/* Icon container */}
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 group-hover:shadow-md"
                      style={{ backgroundColor: `${card.color}18`, color: card.color }}
                    >
                      <IconComp className="w-6 h-6" />
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                      {card.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 leading-relaxed">
                      {card.description}
                    </p>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 break-words mb-4 select-text">
                      {card.value}
                    </p>
                  </div>

                  {/* Actions with Google Theme Hover Effects */}
                  <div className="relative z-20 flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-white/5 pointer-events-auto">
                    {card.actionLink && (
                      <a
                        href={card.actionLink}
                        target={card.actionType === "map" ? "_blank" : undefined}
                        rel={card.actionType === "map" ? "noopener noreferrer" : undefined}
                        className={cn(
                          "inline-flex items-center text-xs font-semibold gap-1.5 py-1.5 px-3 rounded-lg border transition-all duration-200 cursor-pointer active:scale-95",
                          "bg-slate-100/80 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200",
                          card.hoverBg
                        )}
                      >
                        {card.actionType === "email" && "Send Email"}
                        {card.actionType === "map" && "Open Maps"}
                        {card.actionType === "phone" && "Call Desk"}
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {card.copyable && (
                      <button
                        type="button"
                        onClick={(e) => handleCopy(card.value, card.title, e)}
                        className="ml-auto inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-[#4285F4] dark:hover:text-[#4285F4] hover:bg-[#4285F4]/10 dark:hover:bg-[#4285F4]/15 border border-transparent hover:border-[#4285F4]/30 transition-all duration-200 py-1.5 px-2.5 rounded-lg cursor-pointer active:scale-95"
                        title="Copy to clipboard"
                      >
                        {copiedKey === card.title ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-green-500" />
                            <span className="text-xs text-green-500 font-medium">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span className="text-xs">Copy</span>
                          </>
                        )}
                      </button>
                    )}
                    {card.actionType === "socials" && (
                      <div className="flex items-center gap-1.5 ml-auto">
                        <a
                          href="https://www.instagram.com/nith_gdgl?igsh=MXNkODU4bGh1eGo1NQ=="
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-500 hover:text-white hover:bg-[#E4405F] hover:shadow-md hover:shadow-[#E4405F]/30 transition-all duration-200 p-1.5 rounded-lg cursor-pointer hover:scale-110"
                          aria-label="Instagram"
                          title="Open Instagram"
                        >
                          <IconBrandInstagram className="w-4 h-4" />
                        </a>
                        <a
                          href="https://www.linkedin.com/company/dsc-nit-hamirpur/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-500 hover:text-white hover:bg-[#0A66C2] hover:shadow-md hover:shadow-[#0A66C2]/30 transition-all duration-200 p-1.5 rounded-lg cursor-pointer hover:scale-110"
                          aria-label="LinkedIn"
                          title="Open LinkedIn"
                        >
                          <IconBrandLinkedin className="w-4 h-4" />
                        </a>
                        <a
                          href={appConfig.socialLinks.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-500 hover:text-white hover:bg-[#24292e] dark:hover:bg-white dark:hover:text-black hover:shadow-md transition-all duration-200 p-1.5 rounded-lg cursor-pointer hover:scale-110"
                          aria-label="GitHub"
                          title="Open GitHub"
                        >
                          <IconBrandGithub className="w-4 h-4" />
                        </a>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Campus Location & Social Network Hub */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-20">
            
            {/* Left: Campus Location & Connectivity Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 relative rounded-3xl p-6 sm:p-10 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-2xl border border-slate-200/80 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 shadow-xl flex flex-col justify-between overflow-hidden z-10 pointer-events-auto transition-all duration-300"
            >
              <BorderBeam size={140} duration={9} borderWidth={1.5} colorFrom="#4285F4" colorTo="#EA4335" />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center">
                      <Compass className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-mono font-bold tracking-wider text-green-600 dark:text-green-400 uppercase">
                        Active Chapter
                      </span>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        NIT Hamirpur Campus
                      </h3>
                    </div>
                  </div>

                  <span className="text-[11px] font-mono text-slate-400 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5">
                    {orgConfig.location.geo.latitude}° N, {orgConfig.location.geo.longitude}° E
                  </span>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {orgConfig.name} is situated in the picturesque foothills of Himachal Pradesh. Our developer community conducts technical workshops, hackathons, and research sessions right on campus.
                </p>

                <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-black/40 p-5 space-y-3 mb-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#EA4335] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                        {orgConfig.location.address.streetAddress}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {orgConfig.location.address.addressLocality}, {orgConfig.location.address.addressRegion} — Pin Code: {orgConfig.location.address.postalCode}, {orgConfig.location.address.addressCountry}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-2 border-t border-slate-200 dark:border-white/5">
                    <Mail className="w-4 h-4 text-[#4285F4] shrink-0" />
                    <span className="text-xs font-mono text-slate-600 dark:text-slate-300 select-text">
                      {appConfig.clubEmail}
                    </span>
                  </div>
                </div>
              </div>

              {/* Google Themed Interactive Button */}
              <div className="relative z-20 pt-2">
                <a
                  href="https://maps.google.com/?q=National+Institute+of+Technology+Hamirpur"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative w-full overflow-hidden rounded-xl py-3.5 px-6 font-semibold text-sm text-white bg-[#4285F4] hover:bg-gradient-to-r hover:from-[#4285F4] hover:via-[#EA4335] hover:via-[#FBBC05] hover:to-[#34A853] hover:shadow-xl hover:shadow-[#4285F4]/30 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer pointer-events-auto"
                >
                  <MapPin className="w-4 h-4 transition-transform group-hover:scale-110" />
                  <span>Navigate on Google Maps</span>
                  <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </motion.div>

            {/* Right: Direct Social Channels Hub */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 relative rounded-3xl p-6 sm:p-10 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-2xl border border-slate-200/80 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 shadow-xl flex flex-col justify-between overflow-hidden z-10 pointer-events-auto transition-all duration-300"
            >
              <BorderBeam size={140} duration={9} borderWidth={1.5} colorFrom="#FBBC04" colorTo="#34A853" />

              <div className="relative z-10">
                <div className="flex items-center gap-2.5 mb-6">
                  <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-[#4285F4] flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold tracking-wider text-blue-600 dark:text-blue-400 uppercase">
                      Network
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      Community Channels
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  Stay updated with our latest hackathons, tech talks, open-source repositories, and developer stories across our official platforms. Click any channel below to visit:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
                  {socialChannels.map((social) => {
                    const IconComp = social.icon;
                    return (
                      <a
                        key={social.name}
                        href={social.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          "group/item relative z-20 p-4 rounded-2xl bg-slate-50/90 dark:bg-neutral-800/50 hover:bg-white dark:hover:bg-neutral-800/90 border border-slate-200/70 dark:border-white/5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 cursor-pointer pointer-events-auto",
                          social.hoverBorder
                        )}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div 
                            className="w-8 h-8 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover/item:scale-110 shadow-xs"
                            style={{ backgroundColor: `${social.color}18`, color: social.color }}
                          >
                            <IconComp className="w-4 h-4" />
                          </div>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-200/60 dark:bg-white/10 text-slate-600 dark:text-slate-300">
                            {social.badge}
                          </span>
                        </div>
                        <div>
                          <h4 className={cn("text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1 transition-colors duration-200", social.hoverText)}>
                            {social.name}
                            <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover/item:opacity-100 transition-opacity ml-0.5" />
                          </h4>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                            {social.description}
                          </p>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Email Action with Google Color Hover */}
              <div className="relative z-20 p-4 rounded-2xl bg-gradient-to-r from-blue-500/10 via-red-500/5 to-green-500/10 border border-blue-500/20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#4285F4]/15 flex items-center justify-center text-[#4285F4]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">Have a direct proposal?</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">Email us directly anytime</p>
                  </div>
                </div>
                <a
                  href={`mailto:${appConfig.clubEmail}`}
                  className="group relative px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#4285F4] hover:bg-gradient-to-r hover:from-[#4285F4] hover:via-[#EA4335] hover:to-[#34A853] hover:shadow-lg hover:shadow-[#4285F4]/30 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer pointer-events-auto flex items-center gap-1.5"
                >
                  <span>Write Email</span>
                  <ExternalLink className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </motion.div>

          </div>

          {/* --- FAQ SECTION --- */}
          <div className="relative z-10 max-w-4xl mx-auto mt-6 pointer-events-auto">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-xs font-medium text-slate-600 dark:text-slate-300 mb-3">
                <HelpCircle className="w-3.5 h-3.5 text-blue-500" />
                Frequently Asked Questions
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Everything you need to know
              </h2>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, index) => {
                const isOpen = activeFaq === index;
                return (
                  <motion.div
                    key={faq.question}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="group/faq rounded-2xl border border-slate-200/80 dark:border-white/10 hover:border-[#4285F4]/50 dark:hover:border-[#4285F4]/50 bg-white/70 dark:bg-neutral-900/70 backdrop-blur-xl overflow-hidden transition-all duration-300 hover:shadow-md"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveFaq(isOpen ? null : index)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm text-slate-900 dark:text-white group-hover/faq:text-[#4285F4] transition-colors cursor-pointer pointer-events-auto"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={cn(
                          "w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 group-hover/faq:text-[#4285F4]",
                          isOpen && "rotate-180 text-[#4285F4]"
                        )}
                      />
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="px-6 pb-4 pt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-white/5 select-text">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>

      {/* --- FOOTER --- */}
      <Footer />
    </main>
  );
}
