import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { BrassSamai, FortIllustration, GoldDivider, MarigoldToran } from './RoyalOrnaments';

export function HeroSection({ onExplore }) {
  const handleExplore = () => {
    if (onExplore) {
      onExplore();
      return;
    }
    const target = document.getElementById('countdown') || document.getElementById('our-story');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="peshwai-paper relative flex w-full flex-col justify-center overflow-hidden pt-16 sm:pt-[72px] lg:min-h-[92svh]"
    >
      {/* Subtle Sahyadri Fort & Warm Golden Glow in Background */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 68% 45%, rgba(212,175,101,0.22) 0%, rgba(255,244,223,0.92) 56%, #FFF4DF 100%)',
          }}
        />
        <FortIllustration
          className="absolute bottom-0 left-1/2 h-64 w-[560px] -translate-x-1/4 opacity-25 lg:left-[52%] lg:h-80 lg:w-[680px]"
          fill="#641D2B"
          accent="#D4AF65"
        />
      </div>

      {/* Festive Mango-Leaf & Marigold Toran */}
      <div className="pointer-events-none absolute inset-x-0 top-16 z-20 sm:top-[72px]">
        <MarigoldToran className="h-8 w-full opacity-95 drop-shadow-sm sm:h-11 lg:h-12" />
      </div>

      {/* Decorative Brass Samai Lamp (Desktop Left Edge, matching reference) */}
      <div className="pointer-events-none absolute bottom-4 left-2 z-10 hidden xl:block">
        <BrassSamai className="h-52 w-24 opacity-95 drop-shadow-lg" />
      </div>

      {/* Decorative Hanging Temple Bell (Desktop Right Edge, matching reference) */}
      <svg
        viewBox="0 0 64 130"
        className="pointer-events-none absolute top-24 right-6 z-20 hidden h-28 w-14 opacity-90 drop-shadow-md lg:block"
        fill="none"
        aria-hidden="true"
      >
        <line x1="32" y1="0" x2="32" y2="54" stroke="#B08B42" strokeWidth="2" />
        <circle cx="32" cy="58" r="5" fill="#D4AF65" />
        <path
          d="M16 96 C16 74, 22 62, 32 62 C42 62, 48 74, 48 96 L54 104 H10 Z"
          fill="#D4AF65"
          stroke="#8E6822"
          strokeWidth="1.2"
        />
        <circle cx="32" cy="108" r="4.5" fill="#8E6822" />
      </svg>

      {/* Main Split Editorial Layout (Desktop Split, Mobile Stacked) */}
      <div className="relative z-20 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-5 pt-10 pb-14 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:py-16 lg:pl-20 xl:pl-24">
        {/* Couple Photograph in Royal Peshwai Arch Frame (Right on Desktop, Top on Mobile) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-6 lg:justify-end"
        >
          <div className="relative w-full max-w-[330px] sm:max-w-[380px] lg:max-w-[430px]">
            {/* Outer decorative gold aura */}
            <div className="pointer-events-none absolute -inset-3 rounded-t-[220px] rounded-b-[28px] border border-[#D4AF65]/50" />
            <div className="relative overflow-hidden rounded-t-[210px] rounded-b-[22px] border-[3px] border-[#D4AF65] bg-[#FFF9EF] p-2 shadow-[0_24px_60px_-18px_rgba(100,29,43,0.38)]">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[200px] rounded-b-[16px] bg-[#F5E6CB]">
                <img
                  src={eventConfig.hero.coupleImage}
                  alt={eventConfig.hero.coupleImageAlt}
                  className="h-full w-full object-cover object-top"
                  loading="eager"
                  fetchPriority="high"
                />
                {/* Gentle warm bottom fade for royal framing without touching faces */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#641D2B]/25 to-transparent" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Left Typographic Hero Content */}
        <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-6 lg:items-start lg:text-left">
          {/* Marathi Romantic Intro */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-[var(--font-marathi)] text-xl font-medium text-[#521A26] sm:text-2xl lg:text-[26px]"
          >
            {eventConfig.couple.heroSubtitleMarathi}
          </motion.p>

          {/* Hero Marathi Calligraphic Names */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 font-[var(--font-marathi-display)] text-5xl leading-[1.1] tracking-tight text-[#641D2B] drop-shadow-[0_2px_10px_rgba(255,244,223,0.9)] sm:text-6xl lg:mt-3 lg:text-[72px]"
          >
            {eventConfig.couple.displayMarathi}
          </motion.h1>

          {/* English Couple Names */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-1.5 font-[var(--font-display)] text-base font-semibold tracking-[0.26em] text-[#183D2B] uppercase sm:text-xl"
          >
            {eventConfig.couple.displayEnglish}
          </motion.p>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="my-3.5 lg:my-4"
          >
            <GoldDivider className="h-5 w-48 lg:origin-left" />
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="max-w-md font-[var(--font-serif)] text-xl font-medium text-[#4A2525] italic sm:text-2xl"
          >
            {eventConfig.couple.heroTagline}
          </motion.p>

          {/* Date Pill */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38 }}
            className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-[#D4AF65]/75 bg-[#FFF9EF]/95 px-5 py-2 shadow-sm"
          >
            <Calendar className="h-4 w-4 text-[#641D2B]" />
            <span className="font-[var(--font-display)] text-xs font-bold tracking-[0.2em] text-[#641D2B] sm:text-sm">
              {eventConfig.schedule.displayDate}
            </span>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.46 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:mt-7 lg:justify-start"
          >
            <button
              type="button"
              onClick={handleExplore}
              className="group relative inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#D4AF65] bg-[#641D2B] px-7 py-3.5 text-sm font-semibold tracking-[0.12em] text-[#FFF4DF] uppercase shadow-[0_14px_30px_-10px_rgba(100,29,43,0.65)] transition hover:-translate-y-0.5 hover:bg-[#4A131E]"
            >
              <span className="pointer-events-none absolute inset-1 rounded-full border border-[#D4AF65]/35" />
              <span>Explore Invitation</span>
              <ArrowRight className="h-4 w-4 text-[#F1D899] transition-transform group-hover:translate-x-1" />
            </button>

            <a
              href="#rsvp"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('rsvp')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[#641D2B]/40 bg-[#FFF9EF]/95 px-6 py-3.5 text-sm font-semibold tracking-[0.12em] text-[#641D2B] uppercase shadow-sm transition hover:border-[#641D2B] hover:bg-[#641D2B]/5"
            >
              <span>RSVP Now</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
