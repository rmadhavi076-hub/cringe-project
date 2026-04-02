import React from 'react';
import { motion } from 'motion/react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Terminal, Cpu, Radio } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-cyan-400 font-digital selection:bg-fuchsia-500 selection:text-black overflow-x-hidden relative">
      {/* CRT Effects */}
      <div className="scanlines" />
      <div className="noise" />

      {/* Header */}
      <header className="relative z-10 border-b-4 border-fuchsia-500 bg-black p-4 screen-tear">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 neon-border-cyan flex items-center justify-center bg-black">
              <Terminal size={28} className="text-cyan-400" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-5xl font-glitch tracking-tighter text-fuchsia-500 glitch-text" data-text="SYS.OP // NEON_RHYTHM">
                SYS.OP // NEON_RHYTHM
              </h1>
              <span className="text-cyan-400 text-xl tracking-widest">STATUS: ONLINE // V.2.0.4</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-4">
            <div className="px-4 py-2 neon-border-fuchsia text-fuchsia-500 text-xl animate-pulse bg-black">
              CONNECTION_ESTABLISHED
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Game */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <div className="flex items-center gap-4 border-b-2 border-cyan-500 pb-2">
            <Cpu className="text-cyan-400" size={32} />
            <h2 className="text-4xl font-glitch text-cyan-400 tracking-widest glitch-text" data-text="EXECUTE: SNAKE_PROTOCOL">EXECUTE: SNAKE_PROTOCOL</h2>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="screen-tear"
          >
            <SnakeGame />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <div className="p-4 neon-border-cyan bg-black">
              <h4 className="text-fuchsia-500 text-2xl mb-2 border-b border-fuchsia-500/50 pb-1">&gt;&gt; DIRECTIVE_01</h4>
              <p className="text-cyan-400 text-xl leading-tight">
                CONSUME DATA_FRAGMENTS. AVOID SYSTEM_WALLS. AVOID SELF_INTERSECTION. SPEED INCREASES WITH DATA_MASS.
              </p>
            </div>
            <div className="p-4 neon-border-cyan bg-black">
              <h4 className="text-fuchsia-500 text-2xl mb-2 border-b border-fuchsia-500/50 pb-1">&gt;&gt; INPUT_METHOD</h4>
              <p className="text-cyan-400 text-xl leading-tight">
                [ARROW_KEYS] : OVERRIDE_DIRECTION<br/>
                [SPACEBAR] : HALT_PROCESS
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Music & Info */}
        <div className="lg:col-span-5 flex flex-col gap-12 sticky top-8">
          <section className="flex flex-col gap-6">
            <div className="flex items-center gap-4 border-b-2 border-fuchsia-500 pb-2">
              <Radio className="text-fuchsia-500" size={32} />
              <h2 className="text-4xl font-glitch text-fuchsia-500 tracking-widest glitch-text" data-text="STREAM: AUDIO_WAVES">STREAM: AUDIO_WAVES</h2>
            </div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2, delay: 0.1 }}
            >
              <MusicPlayer />
            </motion.div>
          </section>

          <section className="flex flex-col gap-4">
            <h3 className="text-2xl text-cyan-400 border-b-2 border-cyan-500 pb-2">&gt;&gt; QUEUED_TRANSMISSIONS</h3>
            <div className="flex flex-col gap-4">
              {[
                { title: 'CYBER_RUNNER.WAV', artist: 'DIGITAL_ECHO', time: '03:45' },
                { title: 'MIDNIGHT_GRID.MP3', artist: 'RETRO_FUTURE', time: '04:12' },
                { title: 'ELECTRIC_SKY.FLAC', artist: 'SYNTHWAVE_AI', time: '02:58' },
              ].map((track, i) => (
                <div key={i} className="flex items-center justify-between p-3 neon-border-cyan bg-black hover:bg-cyan-900/30 transition-colors group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-fuchsia-500 text-black flex items-center justify-center text-xl font-bold">
                      0{i + 1}
                    </div>
                    <div>
                      <div className="text-xl text-cyan-400 group-hover:text-white">{track.title}</div>
                      <div className="text-lg text-fuchsia-500">{track.artist}</div>
                    </div>
                  </div>
                  <div className="text-xl text-cyan-400">{track.time}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
