import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import heroVideo from '../assets/sparrow-hero.mp4';
import heroPoster from '../assets/sparrow-hero-poster.webp';
import LetsTalkButton from './LetsTalkButton';

export default function Hero({ onOpenContact }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  return (
    <section className="relative pt-36 pb-24 bg-[#f6efe2] text-[#1a110a] overflow-hidden">
      {/* Flyer-style gold swooshes */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="swoosh" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e9c06a" stopOpacity="0.55" />
            <stop offset="1" stopColor="#b8862b" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <path d="M-40 520 C 180 180, 520 40, 760 -40 L 520 -40 C 300 60, 80 240, -40 420 Z" fill="url(#swoosh)" />
        <path d="M1480 300 C 1220 340, 1100 620, 760 900 L 1480 900 Z" fill="url(#swoosh)" />
        <path d="M-40 760 C 300 640, 700 880, 1480 560" fill="none" stroke="#c9a04a" strokeOpacity="0.35" strokeWidth="1.5" />
      </svg>

      <div className="site-container relative z-10 text-center space-y-7">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.35em] text-[#8a6420]"
        >
          Innovate &nbsp;·&nbsp; Automate &nbsp;·&nbsp; Grow
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold leading-[1.06] max-w-4xl mx-auto text-[#1a110a]"
        >
          Technology That Moves Your Business <span className="text-[#b8862b]">Forward.</span>
        </motion.h1>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mx-auto h-0.5 w-20 bg-[#b8862b]" />

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base sm:text-xl text-[#4a3c2d] max-w-3xl mx-auto leading-relaxed font-normal"
        >
          Sparrow IT &amp; Digital Solutions is a software and digital solutions company based in Malegaon, Maharashtra. We engineer custom web applications, mobile platforms, enterprise software, and digital growth engines for ambitious businesses across Maharashtra and beyond.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex items-center justify-center pt-2"
        >
          <LetsTalkButton onClick={() => onOpenContact()} label="Get in Touch" size="lg" />
        </motion.div>

        {/* Hero Video Container (Preloads First Frame On Mobile - No Black Box) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="pt-8 max-w-5xl mx-auto"
        >
          <div className="relative rounded-2xl overflow-hidden aspect-video bg-[#1a110a] shadow-[0_30px_70px_-20px_rgba(26,17,10,0.45)] ring-1 ring-[#b8862b]/30 flex items-center justify-center group cursor-pointer" onClick={togglePlay}>
            <video
              ref={videoRef}
              src={heroVideo}
              poster={heroPoster}
              preload="metadata"
              aria-label="Sparrow brand film: a sparrow flies past websites, mobile apps, business dashboards and digital marketing"
              playsInline
              autoPlay={false}
              controls={isPlaying}
              onEnded={() => setIsPlaying(false)}
              className="w-full h-full object-cover rounded-2xl"
            >
              Your browser does not support video playback.
            </video>

            {/* Haptiq Centered Play Video Translucent Pill Button */}
            {!isPlaying && (
              <button type="button" aria-label="Play the Sparrow brand video" onClick={(e) => { e.stopPropagation(); togglePlay(); }} className="absolute inset-0 w-full bg-slate-950/20 flex items-center justify-center transition-all group-hover:bg-slate-950/30 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#e3b659]/70 rounded-2xl">
                <div className="px-5 py-2.5 rounded-full bg-slate-900/70 hover:bg-slate-900/90 backdrop-blur-md border border-white/30 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 shadow-2xl transition-all group-hover:scale-105">
                  <div className="w-5 h-5 rounded-full border border-white/60 flex items-center justify-center text-white">
                    <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                  </div>
                  <span>Play Video</span>
                </div>
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
