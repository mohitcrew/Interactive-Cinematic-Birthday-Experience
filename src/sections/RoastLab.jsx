import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { FaSkullCrossbones } from 'react-icons/fa';
import AssetImage from '../components/AssetImage.jsx';
import SectionShell from '../components/SectionShell.jsx';
import { cloudinaryAssets, pickAssets } from '../data/assets.js';
import { roasts } from '../data/content.js';
import { sample } from '../utils/random.js';

export default function RoastLab({ audio }) {
  const reactionAssets = pickAssets(cloudinaryAssets.roasts, 6);
  const [roast, setRoast] = useState(roasts[2]);
  const [asset, setAsset] = useState(reactionAssets[0]);
  const [count, setCount] = useState(0);

  const generate = () => {
    setRoast(sample(roasts));
    setAsset(sample(reactionAssets));
    setCount((value) => value + 1);
    audio.meme();
  };

  return (
    <SectionShell id="roast" eyebrow="damage generator" title="Roast Lab">
      <div className="grid items-center gap-6 md:grid-cols-[.9fr_1.1fr]">
        <motion.div className="glass rounded-[30px] p-5" whileHover={{ rotate: -1 }}>
          <AssetImage asset={asset} ratio="aspect-[4/3]" className="w-full rounded-[22px]" />
        </motion.div>
        <div className="glass rounded-[30px] p-6 md:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-honey">damage packet #{count + 1}</p>
          <AnimatePresence mode="wait">
            <motion.h3
              key={roast}
              className="my-8 font-display text-5xl uppercase leading-none text-cream md:text-7xl"
              initial={{ opacity: 0, y: 25, rotate: -2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, y: -20, rotate: 2 }}
            >
              {roast}
            </motion.h3>
          </AnimatePresence>
          <button
            type="button"
            onClick={generate}
            className="focus-ring inline-flex items-center gap-3 rounded-full bg-warning px-6 py-4 font-display text-lg uppercase text-cream shadow-glow transition hover:scale-105"
          >
            <FaSkullCrossbones /> Generate Fresh Damage
          </button>
        </div>
      </div>
    </SectionShell>
  );
}
