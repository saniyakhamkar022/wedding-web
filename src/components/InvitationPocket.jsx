import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, ArrowRight, Sparkles, SkipForward } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { CornerFiligree, CoupleMonogram, GoldDivider } from './RoyalOrnaments';

/**
 * Special Opening Experience: Interactive Royal Maharashtrian Invitation Pocket
 *
 * Stages:
 *  - 'closed': Royal maroon & gold pocket envelope with text cleanly visible
 *              below & on the front flap (zero text clipping or peeking) and
 *              pulsing golden S&S wax seal right at the flap tip.
 *  - 'opening': Seal dissolves/lifts, silk ribbon parts, flap rotates open.
 *  - 'revealed': Front pocket fades cleanly away while the ivory Peshwai
 *                invitation card rises cleanly centered inside the viewport.
 */
export function InvitationPocket({ onComplete, isMuted, onToggleMute, onUserInteractStartMusic }) {
  const [stage, setStage] = useState('closed'); // 'closed' | 'opening' | 'revealed'

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const handleOpenPocket = () => {
    if (stage !== 'closed') return;
    onUserInteractStartMusic?.();
    setStage('opening');

    window.setTimeout(() => {
      setStage('revealed');
    }, 620);
  };

  const handleEnterSite = () => {
    onUserInteractStartMusic?.();
    onComplete?.();
  };

  const handleSkip = () => {
    onComplete?.();
  };

  const sparkles = [
    { left: '12%', top: '20%', delay: 0 },
    { left: '84%', top: '18%', delay: 0.7 },
    { left: '18%', top: '76%', delay: 1.2 },
    { left: '88%', top: '72%', delay: 0.4 },
    { left: '50%', top: '12%', delay: 1.6 },
    { left: '72%', top: '86%', delay: 0.9 },
  ];

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto px-4 py-16 sm:py-10"
      style={{
        background:
          'radial-gradient(circle at 50% 42%, #7D2335 0%, #521420 58%, #2E0B12 100%)',
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Sharvil and Sayli Interactive Engagement Invitation"
    >
      {/* Subtle ornamental mandala background glow */}
      <div
        className="pointer-events-none fixed inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 50%, rgba(212,175,101,0.45) 0%, transparent 55%), url("data:image/svg+xml,%3Csvg width=\'96\' height=\'96\' viewBox=\'0 0 96 96\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' stroke=\'%23d4af65\' stroke-opacity=\'0.35\' stroke-width=\'0.7\'%3E%3Ccircle cx=\'48\' cy=\'48\' r=\'22\'/%3E%3Cpath d=\'M48 8 L58 38 L88 48 L58 58 L48 88 L38 58 L8 48 L38 38 Z\'/%3E%3C/g%3E%3C/svg%3E")',
        }}
      />

      {/* Ambient floating sparkles */}
      {sparkles.map((s, idx) => (
        <motion.span
          key={idx}
          className="pointer-events-none fixed h-1.5 w-1.5 rounded-full bg-[#F1D899]"
          style={{ left: s.left, top: s.top }}
          animate={{ opacity: [0.15, 0.85, 0.15], y: [0, -14, 0], scale: [0.8, 1.3, 0.8] }}
          transition={{ duration: 4.2, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Top Controls: Mute/Unmute & Skip Intro */}
      <div className="fixed top-4 right-4 left-4 z-50 flex items-center justify-between sm:top-6 sm:right-6 sm:left-6">
        <button
          type="button"
          onClick={onToggleMute}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D4AF65]/55 bg-[#3B0F18]/80 px-3.5 py-2 text-xs font-medium tracking-wider text-[#FFF4DF] uppercase backdrop-blur-sm transition hover:border-[#F1D899] hover:bg-[#641D2B]"
          aria-label={isMuted ? 'Unmute ambient music' : 'Mute ambient music'}
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4 text-[#D4AF65]" />
          ) : (
            <Volume2 className="h-4 w-4 text-[#F1D899]" />
          )}
          <span className="hidden sm:inline">{isMuted ? 'Sound Off' : 'Sound On'}</span>
        </button>

        <button
          type="button"
          onClick={handleSkip}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D4AF65]/55 bg-[#3B0F18]/80 px-4 py-2 text-xs font-medium tracking-wider text-[#FFF4DF] uppercase backdrop-blur-sm transition hover:border-[#F1D899] hover:bg-[#641D2B]"
        >
          <span>Skip Intro</span>
          <SkipForward className="h-3.5 w-3.5 text-[#D4AF65]" />
        </button>
      </div>

      {/* Top Sacred Heading */}
      <motion.p
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-20 mb-4 font-[var(--font-marathi)] text-lg tracking-wide text-[#F1D899] sm:mb-6 sm:text-xl"
      >
        {eventConfig.couple.blessingMarathi}
      </motion.p>

      {/* Main Interactive Stage */}
      <div className="relative flex w-full max-w-[356px] items-center justify-center sm:max-w-[436px]">
        <AnimatePresence mode="wait">
          {stage !== 'revealed' ? (
            /* ===== CLOSED / OPENING ROYAL ENVELOPE POCKET ===== */
            <motion.div
              key="envelope-pocket"
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, y: 60, scale: 0.94 }}
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              onClick={handleOpenPocket}
              className="relative w-full cursor-pointer"
              style={{ perspective: '1400px' }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpenPocket();
                }
              }}
              aria-label="Tap to open the royal engagement invitation envelope"
            >
              <div className="maroon-velvet relative h-[350px] w-full overflow-visible rounded-2xl border-2 border-[#D4AF65] shadow-[0_30px_70px_rgba(12,2,5,0.72)] sm:h-[385px]">
                {/* Inner decorative borders */}
                <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#D4AF65]/55" />
                <div className="pointer-events-none absolute inset-3.5 rounded-lg border border-dashed border-[#D4AF65]/30" />
                <CornerFiligree className="pointer-events-none absolute bottom-2 left-2 h-11 w-11" color="#D4AF65" flip="y" />
                <CornerFiligree className="pointer-events-none absolute right-2 bottom-2 h-11 w-11" color="#D4AF65" flip="xy" />

                {/* Subtle Horizontal & Vertical Silk Ribbon Cross */}
                <motion.div
                  animate={stage === 'opening' ? { scaleX: 0, opacity: 0 } : { scaleX: 1, opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className="pointer-events-none absolute inset-x-0 top-[49%] h-px bg-gradient-to-r from-transparent via-[#D4AF65]/80 to-transparent"
                />

                {/* Animated Top Triangular Envelope Flap (with crisp gold-trimmed text ON the flap!) */}
                <motion.div
                  animate={
                    stage === 'opening'
                      ? { rotateX: -165, opacity: 0.15 }
                      : { rotateX: 0, opacity: 1 }
                  }
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
                  className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[176px] sm:h-[192px]"
                >
                  <svg
                    viewBox="0 0 436 192"
                    preserveAspectRatio="none"
                    className="h-full w-full drop-shadow-[0_14px_18px_rgba(12,2,5,0.45)]"
                  >
                    <path
                      d="M4 2 H432 L218 184 Z"
                      fill="#5A1725"
                      stroke="#D4AF65"
                      strokeWidth="2.4"
                    />
                    <path
                      d="M28 11 H408 L218 168 Z"
                      fill="none"
                      stroke="#E8CC8C"
                      strokeWidth="1"
                      strokeOpacity="0.45"
                    />
                  </svg>

                  {/* Text neatly centered INSIDE the upper flap triangle — zero clipping! */}
                  <div className="absolute inset-x-0 top-5 flex flex-col items-center px-10 text-center sm:top-6">
                    <span className="font-[var(--font-serif)] text-xs tracking-[0.26em] text-[#F1D899] uppercase italic sm:text-sm">
                      {eventConfig.couple.envelopeInviteLine}
                    </span>
                    <p className="mt-1 font-[var(--font-marathi)] text-xs text-[#E8CC8C]/95 sm:text-sm">
                      {eventConfig.couple.ceremonyTitleMarathi}
                    </p>
                    <div className="mt-1.5 h-px w-16 bg-gradient-to-r from-transparent via-[#D4AF65] to-transparent" />
                  </div>
                </motion.div>

                {/* Golden Wax Seal Medallion positioned right at the flap apex */}
                <div className="pointer-events-none absolute top-[134px] left-1/2 z-30 -translate-x-1/2 sm:top-[144px]">
                  <motion.div
                    animate={
                      stage === 'closed'
                        ? { scale: [1, 1.055, 1] }
                        : { scale: 1.5, opacity: 0, rotate: 45 }
                    }
                    transition={
                      stage === 'closed'
                        ? { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
                        : { duration: 0.48, ease: 'easeInOut' }
                    }
                    className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#FFF1C9] shadow-[0_0_32px_rgba(212,175,101,0.58),inset_0_2px_10px_rgba(255,255,255,0.45)] sm:h-24 sm:w-24"
                    style={{
                      background:
                        'radial-gradient(circle at 32% 30%, #FFF2C9 0%, #DFB968 42%, #A67B2F 85%, #7D581B 100%)',
                    }}
                  >
                    <div className="flex h-[82%] w-[82%] flex-col items-center justify-center rounded-full border border-[#641D2B]/35">
                      <span className="font-[var(--font-display)] text-lg font-bold tracking-wider text-[#541521] sm:text-xl">
                        {eventConfig.couple.monogram}
                      </span>
                      <Sparkles className="mt-0.5 h-2.5 w-2.5 text-[#641D2B]/80" />
                    </div>
                  </motion.div>
                </div>

                {/* Couple Name & Date cleanly seated in the lower pocket (ZERO overlap!) */}
                <div className="absolute inset-x-0 bottom-6 z-10 flex flex-col items-center px-6 text-center sm:bottom-8">
                  <h2 className="font-[var(--font-display)] text-2xl font-semibold tracking-[0.12em] text-[#FFF4DF] sm:text-[26px]">
                    {eventConfig.couple.displayEnglish}
                  </h2>
                  <GoldDivider className="my-2 h-4 w-36" tone="light" />
                  <p className="font-[var(--font-display)] text-xs font-medium tracking-[0.26em] text-[#F1D899] sm:text-sm">
                    {eventConfig.schedule.displayDateShort}
                  </p>
                </div>
              </div>
            </motion.div>
          ) : (
            /* ===== REVEALED IVORY INVITATION CARD (CRISP, UNOBSTRUCTED, CENTERED) ===== */
            <motion.div
              key="invitation-card"
              initial={{ opacity: 0, y: 72, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="peshwai-paper relative z-40 flex w-full flex-col items-center rounded-2xl border-2 border-[#D4AF65] px-6 py-8 text-center shadow-[0_32px_80px_rgba(12,2,5,0.68)] sm:px-8 sm:py-10"
            >
              <CornerFiligree className="pointer-events-none absolute top-2 left-2 h-11 w-11" color="#B08B42" />
              <CornerFiligree className="pointer-events-none absolute top-2 right-2 h-11 w-11" color="#B08B42" flip="x" />
              <CornerFiligree className="pointer-events-none absolute bottom-2 left-2 h-11 w-11" color="#B08B42" flip="y" />
              <CornerFiligree className="pointer-events-none absolute right-2 bottom-2 h-11 w-11" color="#B08B42" flip="xy" />

              <CoupleMonogram className="h-12 w-16" color="#641D2B" accent="#B08B42" />
              <p className="mt-1 font-[var(--font-marathi)] text-sm font-medium text-[#641D2B]">
                {eventConfig.couple.ceremonyTitleMarathi}
              </p>
              <p className="mt-1 font-[var(--font-display)] text-[11px] font-semibold tracking-[0.26em] text-[#B08B42] uppercase">
                {eventConfig.couple.envelopeInviteLine}
              </p>

              <h1 className="mt-4 font-[var(--font-display)] text-2xl font-semibold tracking-[0.1em] text-[#641D2B] sm:text-3xl">
                {eventConfig.couple.displayEnglish}
              </h1>
              <p className="mt-1 font-[var(--font-marathi-display)] text-2xl text-[#812839] sm:text-[26px]">
                {eventConfig.couple.displayMarathi}
              </p>

              <GoldDivider className="mx-auto my-4 h-4 w-40" />

              <p className="mx-auto max-w-[310px] font-[var(--font-serif)] text-base leading-relaxed text-[#4A2726] italic sm:text-lg">
                {eventConfig.couple.envelopeMessage}
              </p>

              <p className="mt-5 font-[var(--font-display)] text-xs font-semibold tracking-[0.2em] text-[#183D2B] sm:text-[13px]">
                {eventConfig.schedule.displayDate} • 4:00 PM IST
              </p>
              <p className="mt-1 text-xs text-[#6C4D46]">Andheri, Mumbai</p>

              <button
                type="button"
                onClick={handleEnterSite}
                className="group mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D4AF65] bg-[#641D2B] px-7 py-3 text-xs font-semibold tracking-[0.18em] text-[#FFF4DF] uppercase shadow-[0_12px_28px_-8px_rgba(100,29,43,0.65)] transition hover:-translate-y-0.5 hover:bg-[#4A131E]"
              >
                <span>Open Invitation</span>
                <ArrowRight className="h-4 w-4 text-[#F1D899] transition-transform group-hover:translate-x-1" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Helper Prompt Below */}
      <AnimatePresence mode="wait">
        {stage === 'closed' ? (
          <motion.button
            key="tap-prompt"
            type="button"
            onClick={handleOpenPocket}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: [0.75, 1, 0.75], y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ opacity: { duration: 2.2, repeat: Infinity }, y: { duration: 0.4 } }}
            className="relative z-20 mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D4AF65]/45 bg-[#3B0F18]/65 px-5 py-2 font-[var(--font-serif)] text-xs tracking-[0.2em] text-[#F1D899] uppercase backdrop-blur-sm sm:text-sm"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Tap the Golden Seal to Open</span>
          </motion.button>
        ) : stage === 'revealed' ? (
          <motion.p
            key="revealed-prompt"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            exit={{ opacity: 0 }}
            className="relative z-20 mt-5 font-[var(--font-serif)] text-sm tracking-widest text-[#F1D899] italic"
          >
            Click “Open Invitation” to explore the celebration
          </motion.p>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}
