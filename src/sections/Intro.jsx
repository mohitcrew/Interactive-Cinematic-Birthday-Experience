import { motion } from 'framer-motion';
import AssetImage from '../components/AssetImage.jsx';
// AudioToggle removed — audio will autoplay
import FloatingStickers from '../components/FloatingStickers.jsx';
import { cloudinaryAssets, pickAssets } from '../data/assets.js';

export default function Intro({ audio }) {
  const images = pickAssets(cloudinaryAssets.loadingIntro, 4);

  return (
    <section id="home" className="noise relative flex min-h-screen items-center overflow-hidden px-4 pb-20 pt-28">
      <FloatingStickers />
      <div className="mx-auto grid w-full max-w-[min(96rem,calc(100vw-1rem))] items-center gap-10 md:grid-cols-[1.05fr_.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <p className="mb-4 inline-flex rounded-full border border-honey/40 bg-honey/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.28em] text-honey">
            Birthday vibe activated
          </p>
          <h1
            className="glitch-text max-w-5xl font-display text-5xl uppercase leading-[0.9] text-cream md:text-8xl"
            data-text="WELCOME TO KUKKAAA PILLLAAAA UNIVERSE"
          >
            WELCOME TO KUKKAAA PILLLAAAA UNIVERSE
          </h1>
          <p className="mt-6 max-w-xl font-note text-2xl text-dusty md:text-3xl">
            A Kukkaa pillaaaa discovered 6 months ago.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#profile"
              onClick={() => audio.click()}
              className="focus-ring rounded-full bg-cream px-6 py-3 font-display text-lg uppercase text-velvet shadow-glow transition hover:scale-105"
            >
              Open Report
            </a>
          </div>
        </motion.div>
        <div className="relative z-10 min-h-[440px]">
          {images.map((asset, index) => (
            <motion.div
              key={index}
              className="absolute w-40 overflow-hidden rounded-[24px] border border-cream/20 shadow-glow md:w-56"
              style={{
                left: `${(index * 21) % 62}%`,
                top: `${(index * 27) % 58}%`,
                rotate: `${index % 2 ? 7 : -9}deg`,
              }}
              animate={{ y: [-8, 12, -8], rotate: index % 2 ? [7, 11, 7] : [-9, -13, -9] }}
              transition={{ duration: 4 + index * 0.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <AssetImage asset={asset} index={index} className="w-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
