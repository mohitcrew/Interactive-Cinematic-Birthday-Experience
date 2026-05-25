import { motion } from 'framer-motion';
import { useEffect, useMemo, useRef, useState } from 'react';
import AssetImage from '../components/AssetImage.jsx';
import { cloudinaryAssets, pickAssets } from '../data/assets.js';
import { clamp, sample } from '../utils/random.js';

const types = [
  { key: 'funny', label: 'Funny Pic', score: 10 },
  { key: 'rare', label: 'Rare Cursed Pic', score: 25 },
  { key: 'legendary', label: 'Legendary Pic', score: 100 },
  { key: 'cute', label: 'Normal Cute Pic', score: -15 },
];

export default function CatchPhotoGame({ audio }) {
  const assetsByType = useMemo(
    () => ({
      funny: pickAssets(cloudinaryAssets.catchGame.funny, 8),
      rare: pickAssets(cloudinaryAssets.catchGame.rare, 4),
      legendary: pickAssets(cloudinaryAssets.catchGame.legendary, 2),
      cute: pickAssets(cloudinaryAssets.catchGame.cute, 5),
    }),
    [],
  );
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [falling, setFalling] = useState([]);
  const [basket, setBasket] = useState(45);
  const boardRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const weighted = Math.random() > 0.88 ? types[2] : Math.random() > 0.72 ? types[1] : Math.random() > 0.28 ? types[0] : types[3];
      setFalling((items) => [
        ...items.slice(-8),
        {
          id: crypto.randomUUID(),
          x: Math.random() * 82,
          type: weighted,
          asset: sample(assetsByType[weighted.key]),
          duration: clamp(5.2 - score / 80, 2.3, 5.2),
        },
      ]);
    }, clamp(1250 - score * 4, 540, 1250));
    return () => clearInterval(timer);
  }, [assetsByType, score]);

  const catchItem = (item) => {
    const points = item.type.score;
    setScore((value) => Math.max(0, value + points));
    setCombo(points > 0 ? combo + 1 : 0);
    setFalling((items) => items.filter((candidate) => candidate.id !== item.id));
    points > 0 ? audio.arcade() : audio.glitch();
  };

  return (
    <div className="glass overflow-hidden rounded-[30px] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-honey">Catch Embarrassing Photo Game</p>
          <h3 className="font-display text-3xl uppercase text-cream">Vault Escape</h3>
        </div>
        <div className="flex gap-2 font-mono text-sm">
          <span className="rounded-full bg-cream px-3 py-2 text-velvet">Score {score}</span>
          <span className="rounded-full bg-arcade/20 px-3 py-2 text-arcade">Combo {combo}</span>
        </div>
      </div>
      <div
        ref={boardRef}
        className={`relative h-[420px] overflow-hidden rounded-[24px] border border-cream/15 bg-ink ${score >= 70 ? 'shadow-[0_0_40px_rgba(255,61,90,.45)_inset]' : ''}`}
        onMouseMove={(event) => {
          const rect = boardRef.current.getBoundingClientRect();
          setBasket(clamp(((event.clientX - rect.left) / rect.width) * 100, 8, 82));
        }}
        onTouchMove={(event) => {
          const rect = boardRef.current.getBoundingClientRect();
          setBasket(clamp(((event.touches[0].clientX - rect.left) / rect.width) * 100, 8, 82));
        }}
      >
        {falling.map((item) => (
          <motion.button
            type="button"
            key={item.id}
            className={`absolute top-[-90px] w-20 overflow-hidden rounded-2xl border-2 ${
              item.type.key === 'legendary' ? 'border-honey shadow-glow' : item.type.key === 'cute' ? 'border-arcade' : 'border-warning'
            }`}
            style={{ left: `${item.x}%` }}
            animate={{ y: 540, rotate: [0, 12, -8, 0] }}
            transition={{ duration: item.duration, ease: 'linear' }}
            onAnimationComplete={() => setFalling((items) => items.filter((candidate) => candidate.id !== item.id))}
            onClick={() => catchItem(item)}
          >
            <AssetImage asset={item.asset} ratio="aspect-square" className="w-full" />
          </motion.button>
        ))}
        <motion.button
          type="button"
          aria-label="Catcher"
          onClick={() => {
            const nearby = falling.find((item) => Math.abs(item.x - basket) < 12);
            if (nearby) catchItem(nearby);
          }}
          className="absolute bottom-4 h-16 w-28 rounded-[22px] border border-honey bg-honey/80 font-display text-2xl text-velvet shadow-glow"
          style={{ left: `${basket}%`, transform: 'translateX(-50%)' }}
        >
          VAULT
        </motion.button>
        {score >= 100 && (
          <motion.div className="absolute inset-0 grid place-items-center bg-ink/80 p-6 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <p className="font-display text-5xl uppercase text-honey">You Successfully Exposed Kukkaaa Pillaaaaa.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
