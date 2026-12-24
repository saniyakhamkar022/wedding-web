import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Instagram, MessageCircle, ShieldCheck, MailOpen } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { GoldDivider } from './RoyalOrnaments';

export function Footer({ onReplayIntro }) {
  const { instagram, whatsapp } = eventConfig.footer.social;
  const hasSocial = Boolean(instagram || whatsapp);

  return (
    <footer className="forest-silk relative overflow-hidden border-t-2 border-[#D4AF65]/70 text-[#FFF4DF]">
      <div className="mx-auto max-w-6xl px-4 py-12 text-center sm:px-6 sm:py-16 lg:px-8">
        <p className="font-[var(--font-marathi-display)] text-2xl leading-snug text-[#F1D899] sm:text-3xl">
          {eventConfig.footer.quoteMarathi}
        </p>
        <p className="mt-2 font-[var(--font-serif)] text-lg text-[#FFF4DF]/90 italic sm:text-xl">
          {eventConfig.footer.quoteEnglish}
        </p>

        <GoldDivider className="mx-auto my-6 h-5 w-44" tone="light" />

        <div className="flex flex-col items-center">
          <p className="font-[var(--font-display)] text-2xl font-semibold tracking-[0.18em] text-[#FFF4DF] sm:text-3xl">
            {eventConfig.couple.displayEnglish}
          </p>
          <p className="mt-1 font-[var(--font-display)] text-xs font-medium tracking-[0.26em] text-[#E8CC8C] uppercase">
            {eventConfig.schedule.displayDateShort} • Andheri, Mumbai
          </p>
        </div>

        {/* Social Icons — displayed cleanly whenever links are configured */}
        {hasSocial && (
          <div className="mt-6 flex items-center justify-center gap-3">
            {instagram && (
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF65]/60 bg-[#102B1E] text-[#F1D899] transition hover:bg-[#D4AF65] hover:text-[#183D2B]"
              >
                <Instagram className="h-4 w-4" />
              </a>
            )}
            {whatsapp && (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF65]/60 bg-[#102B1E] text-[#F1D899] transition hover:bg-[#D4AF65] hover:text-[#183D2B]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            )}
          </div>
        )}

        {/* Bottom Utility Row */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#D4AF65]/25 pt-6 text-xs text-[#FFF4DF]/75 sm:flex-row">
          <p className="inline-flex items-center gap-1.5">
            <span>Crafted with</span>
            <Heart className="h-3.5 w-3.5 fill-[#D4AF65] text-[#D4AF65]" />
            <span>for {eventConfig.couple.displayEnglish}</span>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[#E8CC8C] transition hover:text-[#FFF4DF]"
              >
                <MailOpen className="h-3.5 w-3.5" />
                <span>Replay Invitation Card</span>
              </button>
            )}
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 text-[#E8CC8C] transition hover:text-[#FFF4DF]"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
