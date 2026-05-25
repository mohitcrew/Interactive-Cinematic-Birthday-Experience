import { motion } from 'framer-motion';

const stickers = ['😭', '⚠️', '💅', '✨', 'K.', '99%', '🧠?', '🍫', '📸', '❤️'];

export default function FloatingStickers({ calm = false }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {stickers.map((sticker, index) => (
        <motion.div
          key={`${sticker}-${index}`}
          className={`absolute rounded-2xl border border-cream/15 bg-cream/10 px-3 py-2 font-display text-sm text-cream shadow-glow backdrop-blur ${
            calm ? 'opacity-30' : 'opacity-70'
          }`}
          style={{
            left: `${(index * 19) % 94}%`,
            top: `${(index * 23) % 88}%`,
          }}
          animate={{
            y: calm ? [-4, 4, -4] : [-10, 16, -10],
            rotate: calm ? [-2, 2, -2] : [-8, 9, -8],
          }}
          transition={{ duration: calm ? 8 + index : 3.6 + index * 0.3, repeat: Infinity, ease: 'easeInOut' }}
        >
          {sticker}
        </motion.div>
      ))}
    </div>
  );
}
