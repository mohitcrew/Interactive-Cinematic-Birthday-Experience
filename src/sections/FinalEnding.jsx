import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useActiveSection } from '../hooks/useActiveSection.js';
import { navItems } from '../data/content.js';
import { FaHeart } from 'react-icons/fa';
import LetterExperience from '../components/LetterExperience.jsx';
import EnvelopeButton from '../components/EnvelopeButton.jsx';
import AssetImage from '../components/AssetImage.jsx';
import FloatingStickers from '../components/FloatingStickers.jsx';
import SectionShell from '../components/SectionShell.jsx';
import { cloudinaryAssets, pickAssets } from '../data/assets.js';

const lines = ['6 months.', 'But somehow...', 'You became family.'];

export default function FinalEnding({ audio, onReplay }) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [letterOpen, setLetterOpen] = useState(false);
  const images = pickAssets(cloudinaryAssets.ending, 3);
  const active = useActiveSection(navItems.map((i) => i.id));

  useEffect(() => {
    const timers = lines.map((_, index) => setTimeout(() => setVisibleLines(index + 1), 700 + index * 1350));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <SectionShell id="final" calm className="min-h-screen bg-[#081426]" eyebrow="final message" title="">
      <FloatingStickers calm />
      <div className="relative z-10 grid min-h-[78vh] items-center gap-8 md:grid-cols-[1fr_.8fr]">
        <div>
          <div className="min-h-[260px] space-y-6">
            <AnimatePresence>
              {lines.slice(0, visibleLines).map((line) => (
                <motion.p
                  key={line}
                  className="font-display text-5xl uppercase leading-none text-cream md:text-8xl"
                  initial={{ opacity: 0, y: 35, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.8 }}
                >
                  {line}
                </motion.p>
              ))}
            </AnimatePresence>
          </div>
          {visibleLines === lines.length && (
            <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <h2 className="mt-8 flex flex-col items-start gap-4 font-display text-4xl uppercase leading-none text-honey sm:text-5xl md:flex-row md:items-center md:text-7xl">
                <span>HAPPY BIRTHDAY KUKKAAA PILLLAAAA</span>
                <EnvelopeButton
                  layoutId="final-heart"
                  onClick={() => {
                    if (active === 'final') {
                      setLetterOpen(true);
                    } else {
                      const el = document.getElementById('final');
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                  }}
                  label={`A Message From Your Annoying Brother ✨`}
                />
              </h2>
              <p className="mt-5 font-note text-2xl text-cream/80">Thank you for being part of my chaos...❤️</p>
              <button
                type="button"
                onClick={() => {
                  audio.glitch();
                  onReplay();
                }}
                className="focus-ring mt-8 rounded-full bg-cream px-6 py-4 font-display text-lg uppercase text-velvet shadow-glow transition hover:scale-105"
              >
                Replay Chaos
              </button>
            </motion.div>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3">
          {images.map((asset, index) => (
            <AssetImage
              key={index}
              asset={asset}
              index={index}
              ratio={index === 0 ? 'aspect-[4/5]' : 'aspect-square'}
              className={`w-full rounded-[28px] border border-cream/15 ${index === 0 ? 'col-span-2 md:col-span-1' : ''}`}
            />
          ))}
        </div>
      </div>
      <LetterExperience open={letterOpen} onClose={() => setLetterOpen(false)} audio={audio} />
    </SectionShell>
  );
}
