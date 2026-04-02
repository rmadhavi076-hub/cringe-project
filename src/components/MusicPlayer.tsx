import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'CYBER_RUNNER.WAV',
    artist: 'DIGITAL_ECHO',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/neon1/400/400',
  },
  {
    id: '2',
    title: 'MIDNIGHT_GRID.MP3',
    artist: 'RETRO_FUTURE',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/neon2/400/400',
  },
  {
    id: '3',
    title: 'ELECTRIC_SKY.FLAC',
    artist: 'SYNTHWAVE_AI',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/neon3/400/400',
  },
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error("Playback failed:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skipTrack = (direction: 'next' | 'prev') => {
    let nextIndex = direction === 'next' ? currentTrackIndex + 1 : currentTrackIndex - 1;
    if (nextIndex >= DUMMY_TRACKS.length) nextIndex = 0;
    if (nextIndex < 0) nextIndex = DUMMY_TRACKS.length - 1;
    setCurrentTrackIndex(nextIndex);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.error("Playback failed:", e));
    }
  }, [currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const currentProgress = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(currentProgress || 0);
    }
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newProgress = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = (newProgress / 100) * audioRef.current.duration;
      setProgress(newProgress);
    }
  };

  return (
    <div className="w-full max-w-md p-6 bg-black neon-border-fuchsia relative group">
      <div className="relative z-10 flex flex-col gap-6">
        <div className="flex items-start gap-6 border-b-2 border-fuchsia-500 pb-6">
          <div className="relative w-32 h-32 flex-shrink-0 neon-border-cyan p-1 bg-black screen-tear">
            <img 
              src={currentTrack.cover} 
              alt={currentTrack.title}
              className="w-full h-full object-cover grayscale contrast-150 mix-blend-screen"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-cyan-500/20 mix-blend-overlay pointer-events-none" />
          </div>

          <div className="flex flex-col overflow-hidden w-full">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-fuchsia-500 animate-pulse" />
              <span className="text-fuchsia-500 text-xl">ACTIVE_STREAM</span>
            </div>
            <h3 className="text-3xl font-glitch text-cyan-400 truncate glitch-text" data-text={currentTrack.title}>{currentTrack.title}</h3>
            <p className="text-white text-2xl mt-1">{currentTrack.artist}</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="relative h-4 w-full bg-black border-2 border-cyan-500 overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-cyan-400"
              style={{ width: `${progress}%` }}
            />
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={progress}
              onChange={handleProgressChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>
          <div className="flex justify-between text-2xl text-cyan-400">
            <span>00:00</span>
            <span>03:45</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t-2 border-fuchsia-500">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => skipTrack('prev')}
              className="text-cyan-400 hover:text-fuchsia-500 transition-colors"
            >
              <SkipBack size={36} />
            </button>
            <button 
              onClick={togglePlay}
              className="w-16 h-16 flex items-center justify-center bg-fuchsia-500 text-black hover:bg-cyan-400 transition-colors neon-bg-fuchsia hover:neon-bg-cyan"
            >
              {isPlaying ? <Pause size={40} /> : <Play size={40} className="ml-2" />}
            </button>
            <button 
              onClick={() => skipTrack('next')}
              className="text-cyan-400 hover:text-fuchsia-500 transition-colors"
            >
              <SkipForward size={36} />
            </button>
          </div>

          <div className="flex items-center gap-3 bg-black border-2 border-cyan-500 p-2">
            <button onClick={() => setIsMuted(!isMuted)} className="text-cyan-400 hover:text-fuchsia-500 transition-colors">
              {isMuted || volume === 0 ? <VolumeX size={24} /> : <Volume2 size={24} />}
            </button>
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.01"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-20 h-2 accent-fuchsia-500 bg-black border border-cyan-500"
            />
          </div>
        </div>
      </div>

      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => skipTrack('next')}
      />
    </div>
  );
};
