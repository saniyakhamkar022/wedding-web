import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Heart, ExternalLink } from 'lucide-react';
import { eventConfig, getVenueMapsInfo } from '../config/eventConfig';
import { CornerFiligree, GoldDivider, TempleLineArt } from './RoyalOrnaments';

export function StoryAndCeremonySection() {
  const mapsInfo = getVenueMapsInfo();

  return (
    <div className="relative">
      {/* Split Architectural Showcase (Matches reference image's Cream + Forest Green split) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-0">
          {/* LEFT: OUR STORY (Peshwai Cream) */}
          <motion.div
            id="our-story"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="gold-border-frame peshwai-paper relative scroll-mt-24 overflow-hidden rounded-3xl p-6 sm:p-10 lg:col-span-6 lg:rounded-r-none lg:border-r-0"
          >
            <CornerFiligree className="pointer-events-none absolute top-2 left-2 h-12 w-12" />

            <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
              <div className="inline-flex items-center gap-2 text-[#812839]">
                <Heart className="h-5 w-5 fill-[#641D2B]/15 text-[#641D2B]" />
                <span className="font-[var(--font-display)] text-[11px] font-semibold tracking-[0.26em] uppercase">
                  Two Hearts • One Journey
                </span>
              </div>

              <h2 className="mt-2 font-[var(--font-marathi-display)] text-3xl text-[#641D2B] sm:text-4xl">
                {eventConfig.story.headingMarathi}
              </h2>
              <p className="font-[var(--font-serif)] text-xl font-medium text-[#183D2B] italic sm:text-2xl">
                {eventConfig.story.headingEnglish}
              </p>
              <GoldDivider className="my-3 h-5 w-40" />

              <p className="mt-2 font-[var(--font-serif)] text-lg leading-relaxed text-[#462624]">
                {eventConfig.story.intro}
              </p>

              {/* Polaroid Couple Photos */}
              <div className="mt-8 grid w-full grid-cols-1 gap-6 sm:grid-cols-2">
                {eventConfig.story.photos.map((photo, idx) => (
                  <motion.figure
                    key={photo.src}
                    whileHover={{ rotate: 0, scale: 1.03, y: -4 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    className={`polaroid-card relative mx-auto w-full max-w-[260px] cursor-default ${
                      idx === 0 ? '-rotate-2' : 'rotate-2 sm:mt-4'
                    }`}
                  >
                    <span className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rotate-1 rounded-[2px] bg-[#E8CC8C]/65 shadow-sm" />
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#F5E6CB]">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-center font-[var(--font-serif)] text-sm font-medium text-[#641D2B] italic">
                      {photo.caption}
                    </figcaption>
                  </motion.figure>
                ))}
              </div>

              {/* Story Milestones */}
              <div className="mt-8 w-full space-y-3 border-t border-[#D4AF65]/40 pt-6">
                {eventConfig.story.milestones.map((item, idx) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-xl bg-[#FFF9EF]/80 p-3.5 text-left ring-1 ring-[#D4AF65]/30"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#641D2B] font-[var(--font-display)] text-xs font-semibold text-[#F1D899]">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#641D2B]">{item.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#5E3E3B]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT: ENGAGEMENT CEREMONY (Forest Green & Antique Gold) */}
          <motion.div
            id="ceremony"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="forest-silk relative flex scroll-mt-24 flex-col justify-between overflow-hidden rounded-3xl border border-[#D4AF65]/70 p-6 text-[#FFF4DF] shadow-[0_24px_60px_-20px_rgba(16,43,30,0.65)] sm:p-10 lg:col-span-6 lg:rounded-l-none"
          >
            <div className="pointer-events-none absolute inset-3 rounded-2xl border border-[#D4AF65]/30" />
            <CornerFiligree className="pointer-events-none absolute top-2 right-2 h-12 w-12" color="#D4AF65" flip="x" />
            <CornerFiligree className="pointer-events-none absolute right-2 bottom-2 h-12 w-12" color="#D4AF65" flip="xy" />

            {/* Delicate Gold Temple Pavilion Line Art */}
            <TempleLineArt
              className="pointer-events-none absolute -right-4 -bottom-2 h-56 w-48 opacity-25 sm:h-64 sm:w-56"
              color="#E8CC8C"
            />

            <div className="relative z-10 flex flex-col items-center text-center sm:items-start sm:text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF65]/45 bg-[#D4AF65]/12 px-3.5 py-1 font-[var(--font-display)] text-[10px] font-semibold tracking-[0.24em] text-[#F1D899] uppercase">
                Save The Date
              </span>

              <h2 className="mt-3 font-[var(--font-marathi-display)] text-3xl text-[#F1D899] sm:text-4xl lg:text-[42px]">
                {eventConfig.couple.ceremonyTitleMarathi}
              </h2>
              <p className="font-[var(--font-serif)] text-xl font-medium text-[#FFF4DF]/90 italic sm:text-2xl">
                {eventConfig.couple.ceremonyTitleEnglish}
              </p>
              <GoldDivider className="my-4 h-5 w-44" tone="light" />

              {/* Event Info Cards */}
              <div className="mt-4 grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3.5 rounded-2xl border border-[#D4AF65]/40 bg-[#102B1E]/65 p-4 text-left backdrop-blur-xs">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF65]/50 bg-[#D4AF65]/15 text-[#F1D899]">
                    <Calendar className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#E8CC8C] uppercase">
                      Date
                    </p>
                    <p className="mt-1 font-[var(--font-serif)] text-xl font-semibold text-[#FFF4DF]">
                      {eventConfig.schedule.displayDateShort}
                    </p>
                    <p className="text-xs text-[#FFF4DF]/70">{eventConfig.schedule.displayDay}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-[#D4AF65]/40 bg-[#102B1E]/65 p-4 text-left backdrop-blur-xs">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF65]/50 bg-[#D4AF65]/15 text-[#F1D899]">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#E8CC8C] uppercase">
                      Time
                    </p>
                    <p className="mt-1 font-[var(--font-serif)] text-xl font-semibold text-[#FFF4DF]">
                      {eventConfig.schedule.displayTime}
                    </p>
                    <p className="text-xs text-[#FFF4DF]/70">
                      India Standard Time ({eventConfig.schedule.timezoneLabel})
                    </p>
                  </div>
                </div>
              </div>

              {/* Confirmed Venue Location Card */}
              <div className="mt-4 w-full rounded-2xl border border-[#D4AF65]/45 bg-[#102B1E]/72 p-5 text-left backdrop-blur-xs">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF65]/50 bg-[#D4AF65]/15 text-[#F1D899]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div className="flex-1">
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#E8CC8C] uppercase">
                      Venue
                    </p>
                    <p className="mt-1 font-[var(--font-marathi)] text-lg font-semibold text-[#FFF4DF] sm:text-xl">
                      {mapsInfo.displayTitle}
                    </p>
                    <p className="mt-1 font-[var(--font-marathi)] text-sm leading-relaxed text-[#FFF4DF]/85">
                      {mapsInfo.displayAddress}
                    </p>
                  </div>
                </div>
              </div>

              {/* Google Maps Button */}
              <div className="mt-7 flex w-full flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-start">
                <a
                  href={mapsInfo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#FFF1C9]/60 bg-gradient-to-r from-[#E6C578] via-[#D4AF65] to-[#C69B48] px-7 py-3.5 text-sm font-bold tracking-[0.1em] text-[#183D2B] uppercase shadow-[0_14px_30px_-10px_rgba(212,175,101,0.5)] transition hover:-translate-y-0.5 hover:brightness-105 sm:w-auto"
                >
                  <MapPin className="h-4 w-4" />
                  <span>{mapsInfo.buttonLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

            <div className="relative z-10 mt-8 border-t border-[#D4AF65]/25 pt-5 text-center sm:text-left">
              <p className="font-[var(--font-serif)] text-base text-[#E8CC8C] italic">
                Traditional Maharashtrian attire is warmly encouraged to celebrate the heritage of the occasion.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
