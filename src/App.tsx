/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Gamepad2, Headphones, Sparkles } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white selection:bg-cyan-500/30 overflow-x-hidden">
      {/* Decorative background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-fuchsia-500/20 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)]" />
      </div>

      <header className="relative pt-12 pb-6 px-6 text-center">
        <motion.div
           initial={{ y: -20, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-[10px] font-mono uppercase tracking-[0.3em] text-zinc-500 mb-4"
        >
          <Sparkles size={12} className="text-cyan-400" />
          Neural Arcade Experience
        </motion.div>
        <motion.h1 
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-500"
        >
          Neon Snake
        </motion.h1>
        <motion.p 
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-zinc-500 mt-2 font-mono text-xs uppercase tracking-widest"
        >
          Retro Logic &bull; Digital Sound &bull; Infinite Pulse
        </motion.p>
      </header>

      <main className="relative flex flex-col xl:flex-row items-center xl:items-start justify-center gap-12 p-8 max-w-7xl mx-auto pb-24">
        {/* Sidebar / Left Column */}
        <motion.section 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="w-full xl:w-auto space-y-8"
        >
          <div className="flex items-center gap-3 mb-6 xl:justify-start justify-center">
            <div className="p-2 bg-zinc-900 border border-zinc-800 rounded-lg text-cyan-400">
              <Headphones size={20} />
            </div>
            <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-400">Neural Playlist</h2>
          </div>
          <MusicPlayer />
          
          <div className="hidden xl:block p-6 bg-zinc-900/40 border border-white/5 rounded-2xl max-w-[340px]">
            <h3 className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-4">Transmission Status</h3>
            <div className="space-y-3">
              <StatusRow label="Buffer" value="Optimized" color="text-green-500" />
              <StatusRow label="Sync" value="Active" color="text-cyan-400" />
              <StatusRow label="Latency" value="12ms" />
            </div>
          </div>
        </motion.section>

        {/* Game Center */}
        <motion.section 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="order-first xl:order-none"
        >
          <div className="flex items-center gap-3 mb-6 justify-center">
            <div className="p-2 bg-zinc-900 border border-zinc-800 rounded-lg text-fuchsia-400 text-shadow-fuchsia">
               <Gamepad2 size={20} />
            </div>
            <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-400">Game Stage 01</h2>
          </div>
          <SnakeGame />
        </motion.section>

        {/* Info Column / Right */}
        <motion.section 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="w-full xl:w-auto hidden 2xl:block space-y-8"
        >
           <div className="w-[280px] space-y-6">
              <div className="space-y-4">
                <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-400">System Logs</h2>
                <div className="space-y-2 p-4 bg-zinc-900/50 rounded-xl border border-zinc-800 font-mono text-[10px] text-zinc-500 leading-relaxed">
                   <p className="text-cyan-400/80">&gt; Kernel initialized...</p>
                   <p>&gt; Audio stream connected</p>
                   <p>&gt; Snake logic running on thread 07</p>
                   <p className="text-fuchsia-400/80">&gt; High precision clock active</p>
                   <p className="animate-pulse">&gt; Waiting for player input_</p>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-gradient-to-br from-zinc-900 to-black border border-zinc-800 shadow-xl overflow-hidden relative group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-fuchsia-500/20 blur-3xl group-hover:scale-150 transition-transform duration-700" />
                <h4 className="text-xs font-bold uppercase mb-2">Pro Tip</h4>
                <p className="text-[11px] text-zinc-500 leading-relaxed font-mono">
                  Eating food increases speed. The beats adapt to your score. 
                  Focus on the visual rhythm for maximum efficiency.
                </p>
              </div>
           </div>
        </motion.section>
      </main>

      <footer className="fixed bottom-6 left-6 right-6 flex justify-between items-center pointer-events-none select-none">
        <div className="text-[10px] font-mono text-zinc-700 uppercase tracking-widest">
           v24.4.30 // AES-256
        </div>
        <div className="text-[10px] font-mono text-zinc-700 uppercase tracking-widest">
           &copy; 2026 AI Studio Build
        </div>
      </footer>
    </div>
  );
}

function StatusRow({ label, value, color = "text-zinc-400" }: { label: string, value: string, color?: string }) {
  return (
    <div className="flex justify-between items-center font-mono text-[10px]">
      <span className="text-zinc-600">{label}</span>
      <span className={color}>{value}</span>
    </div>
  );
}
