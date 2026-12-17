import React from 'react';
import { Music, Pause, Volume2, VolumeX } from 'lucide-react';

export default function MusicPlayer({
  isPlaying,
  isMuted,
  songTitle = 'संगीत सुरू',
  onTogglePlay,
  onToggleMute
}) {
  return (
    <div className="floating-music" role="region" aria-label="पार्श्वसंगीत नियंत्रण">
      <button
        type="button"
        onClick={onTogglePlay}
        className={`floating-music__btn ${isPlaying && !isMuted ? 'floating-music__btn--playing' : ''}`}
        aria-label={isPlaying ? 'संगीत थांबवा' : 'संगीत सुरू करा'}
        title={isPlaying ? 'संगीत थांबवा' : 'संगीत सुरू करा'}
      >
        {isPlaying ? <Pause size={16} /> : <Music size={16} />}
      </button>

      <button
        type="button"
        onClick={onToggleMute}
        className="floating-music__mute"
        aria-label={isMuted ? 'आवाज सुरू करा' : 'आवाज बंद करा'}
        title={isMuted ? 'आवाज सुरू करा' : 'आवाज बंद करा'}
      >
        {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
      </button>

      <span className="floating-music__label">
        {isPlaying ? (isMuted ? 'म्यूट' : songTitle) : 'संगीत'}
      </span>
    </div>
  );
}
