import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaLock, FaLockOpen } from 'react-icons/fa';
import AssetImage from '../components/AssetImage.jsx';
import Modal from '../components/Modal.jsx';
import SectionShell from '../components/SectionShell.jsx';
import { cloudinaryAssets, pickAssets } from '../data/assets.js';
import { memoryCategories } from '../data/content.js';

export default function MemoryUnlocks({ audio }) {
  const [unlocked, setUnlocked] = useState({});
  const [modal, setModal] = useState(null);

  return (
    <SectionShell id="memories" eyebrow="archive access" title="Memory Unlock System">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {memoryCategories.map(([key, title], index) => {
          const assets = pickAssets(cloudinaryAssets.memories[key], 3);
          const isOpen = unlocked[key];
          return (
            <motion.div
              key={key}
              className="glass overflow-hidden rounded-[30px] p-5"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <button
                type="button"
                onClick={() => {
                  setUnlocked((value) => ({ ...value, [key]: !value[key] }));
                  audio.arcade();
                }}
                className="focus-ring mb-4 flex w-full items-center justify-between rounded-2xl bg-cream/10 px-4 py-3 text-left"
              >
                <span className="font-display text-2xl uppercase text-cream">{title}</span>
                {isOpen ? <FaLockOpen className="text-arcade" /> : <FaLock className="text-honey" />}
              </button>
              <div className={`grid grid-cols-3 gap-2 transition ${isOpen ? 'blur-0' : 'blur-sm grayscale'}`}>
                {assets.map((asset, assetIndex) => (
                  <button key={assetIndex} type="button" disabled={!isOpen} onClick={() => setModal(asset)} className="focus-ring overflow-hidden rounded-2xl">
                    <AssetImage asset={asset} ratio="aspect-square" className="w-full rounded-2xl" index={assetIndex} />
                  </button>
                ))}
              </div>
              {!isOpen && <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-warning">locked: tap to unlock memory</p>}
            </motion.div>
          );
        })}
      </div>
      <Modal item={modal} onClose={() => setModal(null)} />
    </SectionShell>
  );
}
