import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Clock } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { getTimeRemainingIST, padTwoDigits } from '../utils/countdown';
import { CornerFiligree, GoldDivider } from './RoyalOrnaments';

/**
 * Live Real-Time Countdown Timer (anchored strictly to India Standard Time Asia/Kolkata)
 * Target: 27 December 2026, 4:00 PM IST
 */
export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState(() =>
    getTimeRemainingIST(eventConfig.schedule.isoDateTimeIST)
  );

  useEffect(() => {
    const updateTimer = () => {
      setTimeLeft(getTimeRemainingIST(eventConfig.schedule.isoDateTimeIST));
    };
    updateTimer();
    const timer = window.setInterval(updateTimer, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { key: 'days', label: 'DAYS', value: padTwoDigits(timeLeft.days) },
    { key: 'hours', label: 'HOURS', value: padTwoDigits(timeLeft.hours) },
    { key: 'minutes', label: 'MINUTES', value: padTwoDigits(timeLeft.minutes) },
    { key: 'seconds', label: 'SECONDS', value: padTwoDigits(timeLeft.seconds) },
  ];

  return (
    <section
      id="countdown"
      className="peshwai-paper relative overflow-hidden border-y border-[#D4AF65]/45 py-14 sm:py-20"
    >
      <div className="gold-shimmer-line pointer-events-none absolute inset-x-0 top-0 h-[2px]" />
      <div className="gold-shimmer-line pointer-events-none absolute inset-x-0 bottom-0 h-[2px]" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7 }}
        >
          <p className="inline-flex items-center gap-2 font-[var(--font-display)] text-[11px] font-semibold tracking-[0.26em] text-[#B08B42] uppercase">
            <Clock className="h-3.5 w-3.5" />
            <span>
              {eventConfig.schedule.displayDateShort} • 4:00 PM {eventConfig.schedule.timezoneLabel}
            </span>
          </p>

          <h2 className="mt-2 font-[var(--font-serif)] text-3xl font-semibold text-[#641D2B] italic sm:text-4xl lg:text-[42px]">
            Counting Down to Our Special Day
          </h2>
          <GoldDivider className="mx-auto my-5 h-5 w-48" />
        </motion.div>

        {timeLeft.isComplete ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="gold-border-frame mx-auto max-w-2xl rounded-2xl bg-[#FFF9EF] px-6 py-10 text-center"
          >
            <Sparkles className="mx-auto h-9 w-9 text-[#D4AF65]" />
            <h3 className="mt-3 font-[var(--font-serif)] text-2xl font-semibold text-[#641D2B] italic sm:text-3xl">
              The Celebration Has Begun — Welcome to SHARVIL &amp; SAYLI&apos;s Engagement!
            </h3>
          </motion.div>
        ) : (
          <div className="mx-auto grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
            {units.map((unit, idx) => (
              <motion.div
                key={unit.key}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="relative overflow-hidden rounded-2xl border-2 border-[#D4AF65]/75 bg-[#FFF9EF] px-3 py-6 shadow-[0_14px_34px_-16px_rgba(100,29,43,0.3)] sm:px-5 sm:py-8"
              >
                <div className="pointer-events-none absolute inset-1.5 rounded-xl border border-[#D4AF65]/35" />
                <CornerFiligree className="pointer-events-none absolute top-0.5 left-0.5 h-6 w-6 opacity-60" />
                <CornerFiligree className="pointer-events-none absolute right-0.5 bottom-0.5 h-6 w-6 opacity-60" flip="xy" />

                <div className="relative h-12 overflow-hidden sm:h-16">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={unit.value}
                      initial={{ y: 24, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -24, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="block font-[var(--font-display)] text-4xl font-bold tracking-wider text-[#641D2B] sm:text-5xl"
                    >
                      {unit.value}
                    </motion.span>
                  </AnimatePresence>
                </div>

                <p className="mt-2 font-[var(--font-display)] text-[11px] font-semibold tracking-[0.22em] text-[#183D2B] sm:text-xs">
                  {unit.label}
                </p>
              </motion.div>
            ))}
          </div>
        )}

        <p className="mt-6 text-xs tracking-wide text-[#6C4D46]">
          Live timer synced to India Standard Time (Asia/Kolkata, IST)
        </p>
      </div>
    </section>
  );
}
