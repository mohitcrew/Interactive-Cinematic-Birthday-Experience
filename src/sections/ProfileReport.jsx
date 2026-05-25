import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import AssetImage from '../components/AssetImage.jsx';
import SectionShell from '../components/SectionShell.jsx';
import { cloudinaryAssets, pickAssets } from '../data/assets.js';
import { profileTraits } from '../data/content.js';

function TraitEffects({ mode }) {
  if (mode === 'sleep') {
    return <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(196,201,255,.28),transparent_22%),radial-gradient(circle_at_75%_12%,rgba(255,255,255,.2),transparent_18%)]" />;
  }
  if (mode === 'water') {
    return <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(69,245,199,.32),transparent_22%)]" />;
  }
  if (mode === 'critical' || mode === 'warning') {
    return <div className="pointer-events-none absolute inset-0 animate-warning bg-warning/12" />;
  }
  if (mode === 'shake') {
    return <div className="pointer-events-none absolute inset-0 animate-soft-shake bg-[linear-gradient(135deg,rgba(255,176,195,.18),rgba(247,200,115,.18))]" />;
  }
  if (mode === 'warm' || mode === 'always') {
    return <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(247,200,115,.28),transparent_42%)]" />;
  }
  if (mode === 'chaos') {
    return (
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,90,125,.26),transparent_18%),radial-gradient(circle_at_80%_30%,rgba(216,201,255,.22),transparent_20%)]">
        <motion.div className="absolute left-4 top-4 text-2xl" animate={{ y: [-4, 6, -4], rotate: [-8, 10, -8] }} transition={{ duration: 1.8, repeat: Infinity }}>
          💥
        </motion.div>
      </div>
    );
  }
  if (mode === 'comedy') {
    return (
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_18%,rgba(247,200,115,.24),transparent_22%),linear-gradient(135deg,rgba(255,244,230,.12),rgba(216,201,255,.1))]">
        <motion.div className="absolute right-4 top-4 text-2xl" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 1.1, repeat: Infinity }}>
          😂
        </motion.div>
      </div>
    );
  }
  if (mode === 'loop') {
    return (
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(216,201,255,.16),rgba(255,176,195,.14))]">
        <motion.div className="absolute right-3 top-3 text-2xl" animate={{ rotate: [0, 360] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}>
          🔁
        </motion.div>
      </div>
    );
  }
  if (mode === 'cringe') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(circle_at_50%_20%,rgba(255,90,125,.34),transparent_28%),linear-gradient(135deg,rgba(255,210,225,.18),rgba(255,90,125,.08))]">
        <motion.div
          className="absolute inset-x-0 top-0 h-1 bg-warning"
          animate={{ opacity: [0.3, 1, 0.3], scaleX: [0.8, 1, 0.8] }}
          transition={{ duration: 0.9, repeat: Infinity }}
        />
        <motion.div
          className="absolute right-4 top-4 text-3xl"
          animate={{ rotate: [-10, 10, -10], y: [0, -6, 0] }}
          transition={{ duration: 1.4, repeat: Infinity }}
        >
          🚨
        </motion.div>
      </div>
    );
  }
  return null;
}

export default function ProfileReport({ audio }) {
  const [open, setOpen] = useState('happiness');

  return (
    <SectionShell id="profile" eyebrow="FBI personality report" title="Character Profile Report">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {profileTraits.map((trait, index) => {
          const Icon = trait.Icon;
          const assets = pickAssets(cloudinaryAssets.profile[trait.key], 1);
          const expanded = open === trait.key;
          return (
            <motion.button
              type="button"
              key={trait.key}
              onClick={() => {
                setOpen(expanded ? '' : trait.key);
                trait.mode === 'always' || trait.mode === 'warm' ? audio.soft() : trait.mode === 'cringe' || trait.mode === 'warning' || trait.mode === 'critical' ? audio.glitch() : audio.click();
              }}
              onMouseEnter={() => (trait.mode === 'warning' || trait.mode === 'cringe' ? audio.glitch() : trait.mode === 'comedy' || trait.mode === 'always' ? audio.soft() : trait.mode === 'chaos' ? audio.meme() : undefined)}
              className={`focus-ring glass relative overflow-hidden rounded-[26px] p-4 text-left transition hover:-translate-y-1 hover:border-honey/70 ${
                trait.mode === 'shake' || trait.mode === 'cringe' ? 'hover:animate-[warning_.18s_step-end_4]' : ''
              }`}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.04, duration: 0.5 }}
            >
              <TraitEffects mode={trait.mode} />
              <div className="relative flex gap-4">
                <AssetImage asset={assets[0]} ratio="aspect-square" className="h-24 w-24 shrink-0 rounded-2xl" index={index} />
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex items-center gap-2 text-honey">
                    <Icon />
                    <span className="font-mono text-xs uppercase tracking-[0.18em]">{trait.title}</span>
                  </div>
                  <p className={`font-display text-3xl uppercase leading-none ${trait.mode === 'cringe' ? 'text-warning' : 'text-cream'}`}>{trait.value}</p>
                  {trait.mode === 'cringe' && (
                    <motion.div className="mt-2 flex items-center gap-2 text-warning" animate={{ scale: [1, 1.04, 1] }} transition={{ duration: 1.2, repeat: Infinity }}>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em]">Cringe detector online</span>
                      <span>💀</span>
                    </motion.div>
                  )}
                  {trait.mode === 'intelligence' || trait.mode === 'crash' ? (
                    <div className="mt-4 h-3 overflow-hidden rounded-full bg-cream/10">
                      <motion.div className="h-full w-1/3 bg-arcade" animate={{ x: ['-100%', '320%'] }} transition={{ duration: 1.2, repeat: Infinity }} />
                    </div>
                  ) : (
                    <div className="mt-4 h-3 overflow-hidden rounded-full bg-cream/10">
                      <motion.div
                        className={`h-full rounded-full ${trait.mode === 'always' ? 'bg-honey' : 'bg-gradient-to-r from-rose to-honey'}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${trait.percent}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: 0.1 }}
                      />
                    </div>
                  )}
                </div>
              </div>
              <AnimatePresence>
                {expanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="relative overflow-hidden"
                  >
                    <p className={`mt-5 rounded-2xl p-4 font-note text-xl ${trait.mode === 'always' ? 'bg-honey/10 text-cream' : 'bg-ink/40 text-dusty'}`}>
                      {trait.note}
                    </p>
                    {trait.mode === 'crash' && <p className="mt-3 font-mono text-xs text-warning">fatal_error: brain.exe stopped responding</p>}
                    {trait.mode === 'cringe' && <p className="mt-3 font-mono text-xs uppercase tracking-[0.24em] text-warning">public safety warning issued</p>}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </SectionShell>
  );
}
