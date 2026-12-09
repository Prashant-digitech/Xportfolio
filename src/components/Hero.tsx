"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone, Mail, MapPin, Layers, Film, PenTool, Award, Users, CheckCircle, Briefcase } from "lucide-react";
import { ProfileData } from "@/app/page";
import { useMagnetic, useTilt, useCountUp } from "@/hooks/useAnimations";
import { uxProjectsList } from "@/data/uxProjects";
import { motion } from "framer-motion";

interface HeroProps {
  profile: ProfileData;
}

export default function Hero({ profile }: HeroProps) {
  const hireBtn = useMagnetic();
  const aboutBtn = useMagnetic();
  const portraitTilt = useTilt();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const softwareIcons = [
    { name: "Ps", color: "bg-[#001d3d]/90 backdrop-blur-md border border-[#00f0ff]/60 text-[#00f0ff] shadow-md", style: "top-[15%] right-[5%]", delay: "0s" },
    { name: "Ai", color: "bg-[#2c1a04]/90 backdrop-blur-md border border-[#ff9f1c]/60 text-[#ff9f1c] shadow-md", style: "top-[45%] right-[-10px]", delay: "1.5s" },
    { name: "Ae", color: "bg-[#1d003d]/90 backdrop-blur-md border border-[#9d4edd]/60 text-[#9d4edd] shadow-md", style: "bottom-[20%] right-[5%]", delay: "0.8s" },
    { name: "Pr", color: "bg-[#210029]/90 backdrop-blur-md border border-[#ea00d9]/60 text-[#ea00d9] shadow-md", style: "bottom-[5%] left-[20%]", delay: "2.1s" },
  ];

  const stats = [
    { value: `${uxProjectsList.length}`, label: "UX Case Studies", icon: <Briefcase className="w-5 h-5 text-gold" /> },
    { value: "10+", label: "Verified Certs", icon: <CheckCircle className="w-5 h-5 text-gold" /> },
    { value: "3+", label: "Years Design Craft", icon: <Award className="w-5 h-5 text-gold" /> },
    { value: "2,000+", label: "Designers Mentored", icon: <Users className="w-5 h-5 text-gold" /> },
  ];

  const nameParts = profile.name.split(" ");
  const firstName = nameParts[0] || "PRASHANT";
  const lastName = nameParts.slice(1).join(" ") || "SISODHIYA";

  const fadeInUp = {
    initial: { opacity: 1, y: 0 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
  };

  const staggerContainer = {
    initial: { opacity: 1 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  return (
    <section id="hero" data-section="home" className="relative pt-32 pb-16 overflow-hidden bg-[#FAFAF7] dark:bg-[#090A0E] text-[#111318] dark:text-white min-h-screen flex flex-col justify-between transition-colors duration-250">
      <div id="home" className="absolute top-0 left-0 w-0 h-0 pointer-events-none" />
      {/* Decorative Golden Blur Background */}
      <div className="absolute top-[20%] left-[-10%] w-[300px] h-[300px] rounded-full bg-gold/5 blur-[100px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-[10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-[#00F0FF]/5 blur-[120px] pointer-events-none animate-pulse-slow" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full flex-grow flex flex-col justify-center">
        {/* Main Grid: Hero content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Panel */}
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="lg:col-span-7 flex flex-col items-start space-y-6 z-10"
          >
            {/* Eyebrow */}
            <motion.div variants={fadeInUp} className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#111827] border border-gray-300 dark:border-[#2A3441] text-[#0A0F1D] dark:text-[#F8FAFC] text-xs font-bold tracking-wider uppercase shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>THE PRASHANT EXPERIENCE</span>
            </motion.div>

            {/* Main Title */}
            <motion.h1 variants={fadeInUp} className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.06] select-none">
              <span className="block text-[#0A0F1D] dark:text-[#F8FAFC]">PRASHANT SISODHIYA</span>
              <span className="block text-[#003882] dark:text-[#00E5FF] text-2xl sm:text-4xl lg:text-5xl mt-2 drop-shadow-sm dark:drop-shadow-[0_4px_16px_rgba(0,229,255,0.25)]">
                MULTIDISCIPLINARY DESIGNER
              </span>
            </motion.h1>

            {/* Primary Statement */}
            <motion.div variants={fadeInUp} className="space-y-2">
              <p className="text-lg sm:text-xl font-bold text-[#0A0F1D] dark:text-[#F8FAFC] leading-snug">
                UI/UX Projects &bull; Graphic Design &bull; Motion &amp; Visual Storytelling
              </p>
              <p className="text-[#1E293B] dark:text-[#CBD5E1] text-sm sm:text-base max-w-xl leading-relaxed font-normal">
                Designing high-clarity digital products, brand identity systems, theatrical keyart, and 4K motion commercials. Combining an engineering foundation (MTech Silver Medalist, VTU) with 3+ years of dedicated UI/UX &amp; visual craft and 2,000+ mentored designers.
              </p>
            </motion.div>

            {/* Credibility Strip Pill */}
            <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-mono uppercase tracking-widest text-[#003882] dark:text-[#00E5FF] font-bold">
              <span>UI/UX CASE STUDIES</span>
              <span className="text-gray-400 dark:text-gray-600">•</span>
              <span>BRAND &amp; GRAPHIC CRAFT</span>
              <span className="text-gray-400 dark:text-gray-600">•</span>
              <span>MOTION &amp; 4K VFX</span>
              <span className="text-gray-400 dark:text-gray-600">•</span>
              <span>FRONT-END SYSTEMS</span>
            </motion.div>

            {/* CTAs */}
            <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-3.5 pt-3">
              <Link
                href="/ux"
                ref={hireBtn.ref as React.Ref<HTMLAnchorElement>}
                onMouseMove={hireBtn.handleMouseMove}
                onMouseLeave={hireBtn.handleMouseLeave}
                style={hireBtn.style}
                className="px-6 py-3 rounded-xl bg-[#003882] hover:bg-[#002D6E] text-white dark:bg-[#00E5FF] dark:hover:bg-[#00c8e0] dark:text-[#06070A] font-extrabold text-xs uppercase tracking-wider flex items-center space-x-2 transition-all duration-200 shadow-md cursor-pointer"
              >
                <span>EXPLORE MY WORK</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </Link>
              <Link
                href="/gallery"
                className="px-5 py-3 rounded-xl bg-white dark:bg-[#1A1F2B] border-2 border-gray-300 dark:border-[#2A3441] hover:border-[#003882] dark:hover:border-[#00E5FF] text-[#0A0F1D] dark:text-[#F8FAFC] font-bold text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-sm flex items-center space-x-1.5"
              >
                <span>13 GALLERIES</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/contact"
                ref={aboutBtn.ref as React.Ref<HTMLAnchorElement>}
                onMouseMove={aboutBtn.handleMouseMove}
                onMouseLeave={aboutBtn.handleMouseLeave}
                style={aboutBtn.style}
                className="px-5 py-3 rounded-xl bg-white dark:bg-[#1A1F2B] border-2 border-gray-300 dark:border-[#2A3441] hover:border-[#003882] dark:hover:border-[#00E5FF] text-[#0A0F1D] dark:text-[#F8FAFC] font-bold text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-sm flex items-center space-x-1.5"
              >
                <span>CONTACT ME</span>
              </Link>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="h-[46px] px-4 rounded-xl text-[#1E293B] dark:text-[#CBD5E1] hover:text-[#003882] dark:hover:text-[#00E5FF] font-bold text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center space-x-1.5"
              >
                <span>VIEW RESUME</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Panel: Portrait with halo, icons, UI screens */}
          <motion.div 
            initial={{ opacity: 1, scale: 1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex justify-center lg:justify-end items-center"
          >
            {/* Custom Pulsing Hero Halo Effect */}
            <div className="hero-halo absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0" />
            
            <div 
              ref={portraitTilt.ref}
              onMouseMove={portraitTilt.handleMouseMove}
              onMouseLeave={portraitTilt.handleMouseLeave}
              style={portraitTilt.style}
              className="relative w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] flex items-center justify-center cursor-pointer transition-transform duration-300 ease-out z-10"
            >
              {/* Rotating glowing golden circle / halo */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-gold/40 animate-spin-slow opacity-60 pointer-events-none" />
              <div className="absolute inset-2 rounded-full border border-gold/25 shadow-[0_0_40px_rgba(212,160,23,0.2)] pointer-events-none" />

              {/* Portrait Container */}
              <div className="relative w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] rounded-full overflow-hidden border-2 border-gold shadow-[0_0_35px_rgba(212,160,23,0.3)] bg-gradient-to-b from-[#0d0d0d] to-[#050505]">
                <Image
                  src="/images/profile/pic.png"
                  alt="Prashant Sisodhiya"
                  fill
                  priority
                  className="object-cover object-top brightness-[1.05] contrast-[1.05]"
                />
              </div>

              {/* Floating Software Icons */}
              {softwareIcons.map((ico, idx) => (
                <div
                  key={idx}
                  className={`absolute w-10 h-10 rounded-md border flex items-center justify-center font-bold text-sm shadow-lg ${ico.color} ${ico.style} animate-float`}
                  style={{ animationDelay: ico.delay }}
                >
                  {ico.name}
                </div>
              ))}

              {/* Floating Figma Icon */}
              <div className="absolute top-[5%] left-[5%] w-10 h-10 rounded-md border border-white/20 bg-[#0d0d0d]/90 backdrop-blur-md shadow-lg flex items-center justify-center animate-float" style={{ animationDelay: "2.5s" }}>
                <svg className="w-5 h-5" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 0C10.7157 0 4 6.71573 4 15C4 20.4069 6.86438 25.1423 11.2 27.8C6.86438 30.4577 4 35.1931 4 40.6C4 48.8843 10.7157 55.6 19 55.6C27.2843 55.6 34 48.8843 34 40.6C34 35.1931 31.1356 30.4577 26.8 27.8C31.1356 25.1423 34 20.4069 34 15C34 6.71573 27.2843 0 19 0Z" fill="url(#figma_grad)" />
                  <defs>
                    <linearGradient id="figma_grad" x1="4" y1="0" x2="34" y2="55.6" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#F24E1E" />
                      <stop offset="0.25" stopColor="#FF7262" />
                      <stop offset="0.5" stopColor="#A259FF" />
                      <stop offset="0.75" stopColor="#1ABC9C" />
                      <stop offset="1" stopColor="#19BC9C" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Floating Live Product Showcase Widget */}
              <Link
                href="/ux?project=tradex"
                className="absolute top-[70%] sm:top-[74%] right-[-15px] sm:right-[-25px] w-48 sm:w-56 p-2.5 rounded-xl border border-[#D4AF37]/40 dark:border-[#D4AF37]/50 bg-white/95 dark:bg-[#0A0E17]/95 backdrop-blur-xl shadow-[0_15px_35px_rgba(0,0,0,0.35),0_0_20px_rgba(0,245,160,0.15)] dark:shadow-[0_15px_35px_rgba(0,0,0,0.8),0_0_20px_rgba(0,245,160,0.2)] hover:border-[#00F5A0] hover:scale-105 transition-all duration-300 animate-float z-20 group/hud cursor-pointer"
                style={{ animationDelay: "1s" }}
                aria-label="Inspect TradeX Pro UX Case Study"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-1.5 mb-1.5">
                  <div className="flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00F5A0] animate-ping" />
                    <span className="text-[9px] font-mono font-bold text-[#0A0F1D] dark:text-white tracking-wider">TradeX Pro // UI/UX</span>
                  </div>
                  <span className="text-[8px] font-mono text-[#00F5A0] font-bold px-1 rounded bg-[#00F5A0]/10 border border-[#00F5A0]/30">CASE STUDY</span>
                </div>
                <div className="relative aspect-[16/9] w-full rounded-lg overflow-hidden border border-white/10 mb-1.5">
                  <Image
                    src="/images/ux/projects/TradeX.png"
                    alt="TradeX Pro Live Interface Preview"
                    fill
                    className="object-cover group-hover/hud:scale-105 transition-transform duration-500"
                    sizes="200px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute bottom-1 left-1.5 text-[8px] font-mono text-[#00F5A0] font-semibold">Institutional Terminal</span>
                </div>
                <div className="flex items-center justify-between text-[8px] font-mono text-gray-600 dark:text-slate-300 pt-0.5">
                  <span className="text-[#B8941F] dark:text-[#F5BA42]">{uxProjectsList.length} UX Case Studies</span>
                  <span className="text-[#003882] dark:text-[#00F0FF] group-hover/hud:translate-x-0.5 transition-transform">Explore →</span>
                </div>
              </Link>

            </div>
          </motion.div>
        </div>

        {/* What I Do Capsules & Achievements Panel */}
        <div className="mt-16 border-t border-black/5 dark:border-white/10 pt-12 flex flex-col space-y-8">
          
          {/* Row 1: Core Disciplines */}
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-[0.3em] text-[#003882] dark:text-[#00E5FF] mb-6">Core Disciplines</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 1: Product Design */}
              <Link
                href="/ux"
                className="group relative p-6 rounded-2xl bg-white dark:bg-[#0F1420] border border-gray-200/90 dark:border-[#2A3441] hover:border-[#003882] dark:hover:border-[#00E5FF]/70 shadow-sm hover:shadow-md dark:shadow-none dark:hover:shadow-[0_8px_30px_rgba(0,229,255,0.12)] transition-all duration-300 cursor-pointer overflow-hidden block"
              >
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#003882]/40 dark:via-[#00E5FF]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="flex items-center space-x-4 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-[#00E5FF]/10 border border-blue-200 dark:border-[#00E5FF]/20 flex items-center justify-center text-[#003882] dark:text-[#00E5FF] group-hover:scale-110 transition-transform duration-300">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold tracking-wider text-[#0A0F1D] dark:text-[#F8FAFC] group-hover:text-[#003882] dark:group-hover:text-[#00E5FF] transition-colors duration-300">UI/UX &amp; Product Design</h4>
                </div>
                <p className="text-xs text-[#1E293B] dark:text-[#CBD5E1] leading-relaxed">
                  Architecting multi-platform SaaS products, responsive layouts, and design systems grounded in user psychology.
                </p>
              </Link>

              {/* Card 2: AI & Client Systems */}
              <Link
                href="/experiments"
                className="group relative p-6 rounded-2xl bg-white dark:bg-[#0F1420] border border-gray-200/90 dark:border-[#2A3441] hover:border-[#5B21B6] dark:hover:border-[#9D4EDD]/70 shadow-sm hover:shadow-md dark:shadow-none dark:hover:shadow-[0_8px_30px_rgba(157,78,221,0.12)] transition-all duration-300 cursor-pointer overflow-hidden block"
              >
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#5B21B6]/40 dark:via-[#9D4EDD]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="flex items-center space-x-4 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-[#9d4edd]/10 border border-purple-200 dark:border-[#9d4edd]/20 flex items-center justify-center text-[#5B21B6] dark:text-[#9d4edd] group-hover:scale-110 transition-transform duration-300">
                    <Film className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold tracking-wider text-[#0A0F1D] dark:text-[#F8FAFC] group-hover:text-[#5B21B6] dark:group-hover:text-[#9d4edd] transition-colors duration-300">AI Experiments &amp; Client Web</h4>
                </div>
                <p className="text-xs text-[#1E293B] dark:text-[#CBD5E1] leading-relaxed">
                  Designing conversational agent interfaces, production client websites, and responsive frontend workflows.
                </p>
              </Link>

              {/* Card 3: Graphic & Motion Identity */}
              <Link
                href="/gallery"
                className="group relative p-6 rounded-2xl bg-white dark:bg-[#0F1420] border border-gray-200/90 dark:border-[#2A3441] hover:border-[#8C6D0F] dark:hover:border-gold/70 shadow-sm hover:shadow-md dark:shadow-none dark:hover:shadow-[0_8px_30px_rgba(212,175,55,0.12)] transition-all duration-300 cursor-pointer overflow-hidden block"
              >
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#8C6D0F]/40 dark:via-gold/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="flex items-center space-x-4 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-[#D4A017]/10 border border-amber-200 dark:border-[#D4A017]/20 flex items-center justify-center text-[#8C6D0F] dark:text-gold group-hover:scale-110 transition-transform duration-300">
                    <PenTool className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold tracking-wider text-[#0A0F1D] dark:text-[#F8FAFC] group-hover:text-[#8C6D0F] dark:group-hover:text-gold transition-colors duration-300">Graphic Design &amp; Motion</h4>
                </div>
                <p className="text-xs text-[#1E293B] dark:text-[#CBD5E1] leading-relaxed">
                  Delivering theatrical movie posters, photo manipulation, brand identity systems, and 4K motion commercials.
                </p>
              </Link>
            </div>
          </div>

          {/* Row 2: Achievements Stats Panel */}
          <div className="p-8 rounded-2xl bg-white dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] shadow-sm">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center md:text-left">
              {stats.map((stat, idx) => (
                <StatCounter key={idx} value={stat.value} label={stat.label} icon={stat.icon} />
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Bottom Bar: Phone, Email, Location */}
      <div className="border-t border-gray-200 dark:border-[#2A3441] mt-12 bg-white/90 dark:bg-[#06070A]/90 py-4 w-full">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs text-[#1E293B] dark:text-[#CBD5E1] font-semibold">
          <div className="flex flex-wrap justify-center items-center gap-6">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-[#003882] dark:text-[#00E5FF]" />
              <a href={`tel:${profile.phone}`} className="hover:text-[#003882] dark:hover:text-[#00E5FF] transition-colors duration-200">{profile.phone}</a>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-[#003882] dark:text-[#00E5FF]" />
              <a href={`mailto:${profile.email}`} className="hover:text-[#003882] dark:hover:text-[#00E5FF] transition-colors duration-200">{profile.email}</a>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-[#003882] dark:text-[#00E5FF]" />
              <span>{profile.location}</span>
            </div>
          </div>
          
          <Link
            href="/contact"
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-[#003882] dark:bg-[#00E5FF] text-white dark:text-[#06070A] hover:bg-[#002D6E] dark:hover:bg-[#00c8e0] transition-all duration-200 cursor-pointer shadow-sm font-extrabold uppercase tracking-wider text-[11px]"
          >
            <span>Let&apos;s Work Together</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </Link>
        </div>
      </div>
    </section>
  );
}

// Sub-component for viewport-triggered count up animations
function StatCounter({ value, label, icon }: { value: string; label: string; icon: React.ReactNode }) {
  const targetNumber = parseInt(value) || 0;
  const suffix = value.replace(/[0-9]/g, ""); // get symbol like '+'
  const { count, elementRef } = useCountUp(targetNumber, 1200);
  const displayValue = count > 0 ? count : targetNumber;

  return (
    <div ref={elementRef} className="flex flex-col md:flex-row items-center md:items-start md:space-x-4 space-y-2 md:space-y-0">
      <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/25 flex items-center justify-center flex-shrink-0 shadow-[inset_0_1px_2px_rgba(255,255,255,0.05)]">
        {icon}
      </div>
      <div>
        <span className="block text-3xl font-extrabold text-[#0A0F1D] dark:text-[#F8FAFC] tracking-tight">
          {displayValue}{suffix}
        </span>
        <span className="text-xs font-semibold text-[#334155] dark:text-[#94A3B8] uppercase tracking-widest">{label}</span>
      </div>
    </div>
  );
}
