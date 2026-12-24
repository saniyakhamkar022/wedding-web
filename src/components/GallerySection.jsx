import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Images, X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { GoldDivider } from './RoyalOrnaments';

export function GallerySection() {
  const allImages = eventConfig.gallery.images;
  const categories = ['All', ...new Set(allImages.map((img) => img.category))];

  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredImages =
    activeCategory === 'All'
      ? allImages
      : allImages.filter((img) => img.category === activeCategory);

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredImages.length);
  };

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredImages.length) % filteredImages.length);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  });

  return (
    <section
      id="gallery"
      className="peshwai-paper relative scroll-mt-20 border-y border-[#D4AF65]/40 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 font-[var(--font-display)] text-[11px] font-semibold tracking-[0.26em] text-[#B08B42] uppercase">
            <Images className="h-3.5 w-3.5" />
            <span>Precious Moments</span>
          </span>
          <h2 className="mt-2 font-[var(--font-marathi-display)] text-3xl text-[#641D2B] sm:text-4xl lg:text-[42px]">
            {eventConfig.gallery.headingMarathi}
          </h2>
          <p className="font-[var(--font-serif)] text-xl font-medium text-[#183D2B] italic sm:text-2xl">
            {eventConfig.gallery.headingEnglish}
          </p>
          <GoldDivider className="mx-auto my-4 h-5 w-44" />
          <p className="mx-auto max-w-lg font-[var(--font-serif)] text-lg text-[#5C3D39]">
            {eventConfig.gallery.subtitle}
          </p>
        </motion.div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase transition ${
                  isActive
                    ? 'border-[#641D2B] bg-[#641D2B] text-[#FFF4DF] shadow-md'
                    : 'border-[#D4AF65]/60 bg-[#FFF9EF] text-[#641D2B] hover:border-[#641D2B]/50 hover:bg-[#D4AF65]/15'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Polaroid-Inspired Responsive Photo Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img, idx) => (
              <motion.figure
                layout
                key={img.id}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -6, rotate: idx % 2 === 0 ? -0.8 : 0.8 }}
                onClick={() => setLightboxIndex(idx)}
                className="polaroid-card group cursor-pointer rounded-sm"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#F5E6CB]">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-106"
                    style={{ objectPosition: img.objectPosition || 'center center' }}
                    loading="lazy"
                  />
                  {/* Subtle hover overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-[#641D2B]/0 transition duration-300 group-hover:bg-[#641D2B]/32">
                    <span className="flex h-11 w-11 scale-75 items-center justify-center rounded-full border border-[#FFF4DF]/80 bg-[#641D2B]/80 text-[#FFF4DF] opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>
                </div>
                <figcaption className="mt-3 flex items-center justify-between px-1">
                  <span className="font-[var(--font-serif)] text-base font-medium text-[#641D2B] italic">
                    {img.caption}
                  </span>
                  <span className="text-[10px] font-semibold tracking-[0.16em] text-[#B08B42] uppercase">
                    {img.category}
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && filteredImages[lightboxIndex] && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A080C]/92 p-4 backdrop-blur-md"
              onClick={() => setLightboxIndex(null)}
              role="dialog"
              aria-modal="true"
              aria-label="Expanded Gallery Photo"
            >
              {/* Close */}
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="absolute top-4 right-4 z-30 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D4AF65]/60 bg-[#3B0F18]/80 text-[#FFF4DF] transition hover:bg-[#641D2B]"
                aria-label="Close lightbox"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Previous */}
              {filteredImages.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  className="absolute left-3 z-30 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D4AF65]/60 bg-[#3B0F18]/80 text-[#FFF4DF] transition hover:bg-[#641D2B] sm:left-6"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              {/* Image Frame */}
              <motion.div
                key={filteredImages[lightboxIndex].id}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.28 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[86vh] max-w-4xl overflow-hidden rounded-2xl border border-[#D4AF65]/70 bg-[#FFF9EF] p-2 shadow-2xl sm:p-3"
              >
                <img
                  src={filteredImages[lightboxIndex].src}
                  alt={filteredImages[lightboxIndex].alt}
                  className="max-h-[72vh] w-auto rounded-lg object-contain"
                />
                <div className="mt-2.5 flex items-center justify-between px-2 pb-1">
                  <p className="font-[var(--font-serif)] text-lg font-medium text-[#641D2B] italic">
                    {filteredImages[lightboxIndex].caption}
                  </p>
                  <span className="text-xs font-semibold tracking-widest text-[#B08B42] uppercase">
                    {lightboxIndex + 1} / {filteredImages.length}
                  </span>
                </div>
              </motion.div>

              {/* Next */}
              {filteredImages.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  className="absolute right-3 z-30 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D4AF65]/60 bg-[#3B0F18]/80 text-[#FFF4DF] transition hover:bg-[#641D2B] sm:right-6"
                  aria-label="Next photo"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
