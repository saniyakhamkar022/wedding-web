import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { GoldDivider, PeacockFlourish } from './RoyalOrnaments';

export function TraditionsSection() {
  return (
    <section id="traditions" className="relative scroll-mt-20 overflow-hidden py-6 sm:py-10">
      {/* Dark Forest Green Featured Banner */}
      <div className="forest-silk relative overflow-hidden border-y border-[#D4AF65]/60">
        {/* Background moody courtyard image on left fading into green silk */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-full opacity-30 sm:w-2/3 lg:w-1/2">
          <img
            src={eventConfig.traditions.bannerImage}
            alt={eventConfig.traditions.bannerAlt}
            className="h-full w-full object-cover object-center"
            loading="lazy"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(24,61,43,0.18) 0%, rgba(24,61,43,0.72) 60%, #183D2B 100%)',
            }}
          />
        </div>

        {/* Decorative Peacock Paisley Gold Line Flourish (Right) */}
        <PeacockFlourish
          className="pointer-events-none absolute -top-6 -right-10 h-64 w-64 opacity-45 sm:h-72 sm:w-72"
          color="#D4AF65"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-5 py-14 text-center sm:px-8 sm:py-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 font-[var(--font-display)] text-[11px] font-semibold tracking-[0.26em] text-[#E8CC8C] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Royal Heritage</span>
            </span>

            <h2 className="mt-2 font-[var(--font-marathi-display)] text-4xl text-[#F1D899] sm:text-5xl">
              {eventConfig.traditions.headingMarathi}
            </h2>
            <p className="mt-1 font-[var(--font-serif)] text-xl text-[#FFF4DF] italic sm:text-2xl">
              {eventConfig.traditions.headingEnglish}
            </p>
            <GoldDivider className="mx-auto my-4 h-5 w-48" tone="light" />
            <p className="mx-auto max-w-xl font-[var(--font-serif)] text-lg text-[#FFF4DF]/88 sm:text-xl">
              {eventConfig.traditions.subtitle}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
