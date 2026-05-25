import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import FloatingStickers from './FloatingStickers.jsx';

const logs = [
  'Scanning Kukkaaa pillaaa Energy Levels...🤔',
  'Loading Drama Database...🥴',
  'Generating Emotional Damage...😵‍💫',
  'Finding Brain Cells...🤥',
  'WARNING: Too Much Chaos Detected...🤡😹',
  'Calibrating Gremlin Mode...👻👽',
  'Unlocking Certified Ice Cream lover...🍧',
];

const doodles = ['✎', '♡', '✦', '☁', '✧', '♪'];

export default function LoadingScreen({ onEnter, audio }) {
  const [progress, setProgress] = useState(0);
  const [lineIndex, setLineIndex] = useState(0);
  const [pulse, setPulse] = useState(0);

  const currentLine = useMemo(() => logs[lineIndex % logs.length], [lineIndex]);

  useEffect(() => {
    const progressTimer = setInterval(() => {
      setProgress((value) => Math.min(100, value + (value < 72 ? 4 : value < 90 ? 2 : 1)));
      setPulse((value) => value + 1);
    }, 240);
    const lineTimer = setInterval(() => setLineIndex((value) => value + 1), 900);
    return () => {
      clearInterval(progressTimer);
      clearInterval(lineTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      <motion.section
        className="fixed inset-0 z-[100] flex min-h-screen items-center justify-center overflow-hidden bg-[#120716] p-4 text-cream"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.02 }}
        transition={{ duration: 0.7 }}
      >
        <FloatingStickers />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(247,200,115,.36),transparent_22%),radial-gradient(circle_at_80%_15%,rgba(198,181,255,.36),transparent_26%),radial-gradient(circle_at_50%_85%,rgba(240,120,160,.22),transparent_28%),linear-gradient(180deg,rgba(18,7,22,.9),rgba(35,10,30,.98))]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px)] bg-[length:100%_4px] opacity-30" />
        <motion.div
          className="absolute left-[8%] top-[14%] text-4xl md:text-6xl"
          animate={{ y: [-8, 12, -8], rotate: [-6, 10, -6] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          💅
        </motion.div>
        <motion.div
          className="absolute right-[10%] top-[22%] text-3xl md:text-5xl"
          animate={{ y: [10, -12, 10], rotate: [8, -6, 8] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          😭
        </motion.div>
        <motion.div
          className="absolute bottom-[15%] left-[14%] text-3xl md:text-5xl"
          animate={{ y: [-6, 8, -6], x: [0, 12, 0] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          ✨
        </motion.div>
        <motion.div
          className="relative w-full max-w-4xl overflow-hidden rounded-[32px] border border-white/20 bg-white/10 p-5 shadow-[0_30px_120px_rgba(0,0,0,.35)] backdrop-blur-2xl md:p-8"
          initial={{ y: 28, opacity: 0, scale: 0.98 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.34em] text-honey">Hey wait something is loading...🧐</p>
              <h1 className="mt-2 font-display text-4xl uppercase leading-none text-cream md:text-7xl" data-text="KUKKAAA CHAOS LOADING">
                KUKKAAA CHAOS LOADING
              </h1>
            </div>
            <motion.div
              className="rounded-full border border-white/20 bg-white/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.25em] text-cream"
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            >
              emotional link stable...🥱
            </motion.div>
          </div>
          <div className="mt-6 flex flex-wrap gap-2 text-sm md:text-base">
            {doodles.map((doodle, index) => (
              <motion.span
                key={doodle}
                className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-note text-cream"
                animate={{ y: [0, index % 2 ? -4 : 4, 0], rotate: [0, index % 2 ? 8 : -8, 0] }}
                transition={{ duration: 2 + index * 0.12, repeat: Infinity }}
              >
                {doodle}
              </motion.span>
            ))}
          </div>
          <div className="mt-6 grid gap-2 font-note text-base text-cream/90 md:text-lg">
            <motion.p key={currentLine} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl bg-black/15 px-4 py-3 shadow-inner">
              &gt; {currentLine}
            </motion.p>
            {logs.map((log, index) => (
              <motion.p
                key={log}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: index <= lineIndex ? 1 : 0.45, x: 0 }}
                transition={{ delay: 0.15 + index * 0.1 }}
                className={index === logs.length - 1 ? 'text-honey' : 'text-cream/80'}
              >
                <span className="mr-2 inline-block w-6 text-right text-honey">{index < lineIndex ? '✓' : '…'}</span>
                {log}
              </motion.p>
            ))}
          </div>
          <div className="mt-7 overflow-hidden rounded-[22px] border border-white/15 bg-white/10 p-2 shadow-inner">
            <motion.div
              className="relative h-4 rounded-full bg-gradient-to-r from-rose via-honey to-[#b8a1ff]"
              initial={{ width: '0%' }}
              animate={{ width: `${Math.max(progress, 8)}%` }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              <motion.span
                className="absolute inset-y-0 left-0 w-10 rounded-full bg-white/40 blur-md"
                animate={{ x: ['-20%', '240%'] }}
                transition={{ duration: 1.7, repeat: Infinity, ease: 'linear' }}
              />
            </motion.div>
          </div>
          <div className="mt-3 flex items-center justify-between font-mono text-xs uppercase tracking-[0.24em] text-cream/70">
            <span>surprise_progress.exe</span>
            <span>{progress}%</span>
          </div>
          <motion.button
            type="button"
            className="focus-ring mt-8 w-full rounded-full border border-white/25 bg-gradient-to-r from-[#ffe4ed] via-[#f7c873] to-[#dac7ff] px-6 py-4 font-display text-lg uppercase text-velvet shadow-[0_20px_45px_rgba(255,180,210,.25)] transition hover:scale-[1.02] md:w-auto"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: progress >= 72 ? 1 : 0.72, y: 0, scale: [1, 1.03, 1] }}
            transition={{ delay: 1.8, duration: 1.8, repeat: Infinity }}
            onClick={() => {
              try {
                // enable audio under user gesture and start background loop
                audio?.setEnabled && audio.setEnabled(true);
                audio?.startLoop && audio.startLoop('bgLoop', { volume: 0.35 });
                // small click sound and transition
                audio?.glitch && audio.glitch();
              } catch {}
              onEnter();
            }}
          >
            Enter the Chaos Universe
          </motion.button>
        </motion.div>
      </motion.section>
    </AnimatePresence>
  );
}
