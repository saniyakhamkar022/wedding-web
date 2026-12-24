import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { InvitationPocket } from '../components/InvitationPocket';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { CountdownSection } from '../components/CountdownSection';
import { StoryAndCeremonySection } from '../components/StoryAndCeremonySection';
import { TraditionsSection } from '../components/TraditionsSection';
import { GallerySection } from '../components/GallerySection';
import { RsvpSection } from '../components/RsvpSection';
import { Footer } from '../components/Footer';
import { ambientMusic } from '../utils/ambientMusic';

export function HomePage() {
  const [showIntro, setShowIntro] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    return () => {
      ambientMusic.destroy();
    };
  }, []);

  const handleUserInteractStartMusic = async () => {
    if (!ambientMusic.isPlaying) {
      const started = await ambientMusic.start();
      if (started) setIsMuted(false);
    }
  };

  const handleToggleMute = async () => {
    const nextMuted = await ambientMusic.toggle();
    setIsMuted(nextMuted);
  };

  const handleIntroComplete = () => {
    setShowIntro(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setShowIntro(true);
  };

  return (
    <div className="min-h-screen bg-[#FFF4DF] text-[#3E1C22]">
      {/* Special Opening Experience: Interactive Royal Invitation Pocket */}
      <AnimatePresence>
        {showIntro && (
          <InvitationPocket
            onComplete={handleIntroComplete}
            isMuted={isMuted}
            onToggleMute={handleToggleMute}
            onUserInteractStartMusic={handleUserInteractStartMusic}
          />
        )}
      </AnimatePresence>

      {/* Main Website Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showIntro ? 0.15 : 1 }}
        transition={{ duration: 0.8 }}
        aria-hidden={showIntro}
      >
        <Navbar isMuted={isMuted} onToggleMute={handleToggleMute} />

        <main>
          <HeroSection
            onExplore={() => {
              document.getElementById('countdown')?.scrollIntoView({ behavior: 'smooth' });
            }}
          />
          <CountdownSection />
          <StoryAndCeremonySection />
          <TraditionsSection />
          <GallerySection />
          <RsvpSection />
        </main>

        <Footer onReplayIntro={handleReplayIntro} />
      </motion.div>
    </div>
  );
}
