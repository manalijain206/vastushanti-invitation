import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import invitationConfig from './config/invitationConfig';
import OpeningHero from './components/OpeningHero';
import InvitationCard from './components/InvitationCard';
import VenueSection from './components/VenueSection';
import ScheduleSection from './components/ScheduleSection';
import ClosingSection from './components/ClosingSection';
import MusicPlayer from './components/MusicPlayer';
import { createAmbientPlayer } from './utils/ambientAudio';

export default function App() {
  // 'closed' -> 'opening' (दार उघडून आत झूम) -> 'murti' (प्रथम फक्त मूर्ती दर्शन) -> 'revealed' (मग मराठी संदेश व पुढे स्क्रोल)
  const [doorPhase, setDoorPhase] = useState('closed');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const audioPlayerRef = useRef(null);
  const toastTimerRef = useRef(null);
  const phaseTimerRef = useRef(null);
  const messageTimerRef = useRef(null);

  useEffect(() => {
    audioPlayerRef.current = createAmbientPlayer(
      invitationConfig.audio.customAudioUrl,
      invitationConfig.audio.defaultVolume,
      invitationConfig.audio.youtubeVideoId
    );

    return () => {
      if (audioPlayerRef.current) {
        audioPlayerRef.current.dispose();
      }
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
      if (phaseTimerRef.current) {
        clearTimeout(phaseTimerRef.current);
      }
      if (messageTimerRef.current) {
        clearTimeout(messageTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showToast = (message) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 2800);
  };

  const startMusicIfNeeded = async () => {
    if (audioPlayerRef.current && !isPlaying) {
      const started = await audioPlayerRef.current.start();
      if (started) {
        setIsPlaying(true);
      }
    }
  };

  const handleOpenDoor = () => {
    if (doorPhase !== 'closed') return;
    // मोबाईल व डेस्कटॉप ब्राउझरवर ऑडिओ अनलॉक होण्यासाठी क्लिकबरोबर लगेच पार्श्वसंगीत सुरू करणे
    startMusicIfNeeded();
    setDoorPhase('opening');

    if (phaseTimerRef.current) clearTimeout(phaseTimerRef.current);
    if (messageTimerRef.current) clearTimeout(messageTimerRef.current);

    // १. प्रथम दार उघडून आतील अंगणात प्रवेश झाल्यावर ३डी तीर्थंकर मूर्ती दर्शन
    phaseTimerRef.current = setTimeout(() => {
      setDoorPhase('murti');
    }, 1500);

    // २. त्यानंतर लगेच ०.५५ सेकंदांनी मूर्तीच्या वर मराठी संदेश ओळीनुसार प्रकट होणे
    messageTimerRef.current = setTimeout(() => {
      setDoorPhase('revealed');
    }, 2050);
  };

  const handleProceedToInvitation = async () => {
    if (doorPhase !== 'revealed') {
      setDoorPhase('revealed');
    }
    await startMusicIfNeeded();

    requestAnimationFrame(() => {
      setTimeout(() => {
        const target = document.getElementById('invitation');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
    });
  };

  const handleTogglePlay = async () => {
    if (!audioPlayerRef.current) return;
    if (isPlaying) {
      audioPlayerRef.current.pause();
      setIsPlaying(false);
    } else {
      const started = await audioPlayerRef.current.start();
      if (started) {
        setIsPlaying(true);
        if (isMuted) {
          audioPlayerRef.current.setMuted(false);
          setIsMuted(false);
        }
      }
    }
  };

  const handleToggleMute = async () => {
    if (!audioPlayerRef.current) return;
    if (!isPlaying) {
      const started = await audioPlayerRef.current.start();
      if (started) {
        setIsPlaying(true);
        setIsMuted(false);
        audioPlayerRef.current.setMuted(false);
      }
      return;
    }
    const nextMuted = !isMuted;
    audioPlayerRef.current.setMuted(nextMuted);
    setIsMuted(nextMuted);
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const { share } = invitationConfig;

    if (navigator.share) {
      try {
        await navigator.share({
          title: share.title,
          text: share.text,
          url: shareUrl
        });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const temp = document.createElement('textarea');
        temp.value = shareUrl;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      showToast(share.copiedMessage);
    } catch {
      showToast('लिंक कॉपी करता आली नाही.');
    }
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isRevealed = doorPhase === 'revealed';

  return (
    <div className={`app-shell ${!isRevealed ? 'app-shell--locked' : ''}`}>
      {/* फ्लोटिंग संगीत प्लेयर */}
      <MusicPlayer
        isPlaying={isPlaying}
        isMuted={isMuted}
        songTitle={invitationConfig.audio.songTitle}
        onTogglePlay={handleTogglePlay}
        onToggleMute={handleToggleMute}
      />

      {/* ०१. कमानीदार प्रवेशद्वार -> ३डी दरवाजा उघडणे -> ३डी जैन तीर्थंकर दर्शन */}
      <OpeningHero
        config={invitationConfig}
        doorPhase={doorPhase}
        onOpenDoor={handleOpenDoor}
        onProceedToInvitation={handleProceedToInvitation}
      />

      {/* ०२ ते ०५ — मुख्य निमंत्रण प्रवाह */}
      <AnimatePresence>
        {isRevealed && (
          <motion.main
            className="invitation-flow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
          >
            {/* ०२. सस्नेह निमंत्रण */}
            <InvitationCard config={invitationConfig} />

            {/* ०३. स्थळ व पत्ता */}
            <VenueSection config={invitationConfig} onNotify={showToast} />

            {/* ०४. कार्यक्रमाची रूपरेषा व काउंटडाउन */}
            <ScheduleSection config={invitationConfig} />

            {/* ०५. सस्नेह – Waral Family */}
            <ClosingSection
              config={invitationConfig}
              onShare={handleShare}
              onScrollTop={handleScrollTop}
            />
          </motion.main>
        )}
      </AnimatePresence>

      {/* वर जाण्यासाठी छोटे फ्लोटिंग बटण */}
      <AnimatePresence>
        {isRevealed && showScrollTop && (
          <motion.button
            type="button"
            className="floating-top-btn"
            onClick={handleScrollTop}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.25 }}
            aria-label="वर जा"
            title="वर जा"
          >
            <ArrowUp size={19} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* सूचना संदेश (Toast) */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            className="toast-banner"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 18, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 12, x: '-50%' }}
            transition={{ duration: 0.25 }}
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
