import { motion } from 'framer-motion';
import { FaEnvelopeOpenText, FaHeart, FaStar } from 'react-icons/fa';

export default function EnvelopeButton({ onClick, layoutId, label = 'Open Letter' }) {
  return (
    <motion.button
      type="button"
      layoutId={layoutId}
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      whileHover={{ scale: 1.04, y: -2 }}
      className="focus-ring group relative isolate inline-flex min-h-[68px] w-full max-w-[min(100%,380px)] items-center gap-2.5 overflow-hidden rounded-[22px] border border-white/35 bg-gradient-to-br from-[#fff4df] via-[#ffb4cc] to-[#cbb8ff] px-3 py-3 text-left text-velvet shadow-[0_18px_55px_rgba(255,166,193,.34)] transition hover:shadow-[0_24px_70px_rgba(247,200,115,.36)] sm:min-h-[76px] sm:gap-3 sm:rounded-[28px] sm:px-5 md:w-auto"
      aria-label={label}
    >
      <motion.span
        className="absolute inset-y-0 -left-24 w-20 rotate-12 bg-white/45 blur-xl"
        animate={{ x: ['0%', '620%'] }}
        transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' }}
      />
      <span className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_18%,rgba(255,255,255,.72),transparent_24%),radial-gradient(circle_at_88%_78%,rgba(255,247,210,.62),transparent_28%)]" />
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-velvet text-cream shadow-[inset_0_0_0_1px_rgba(255,255,255,.16),0_10px_24px_rgba(74,18,39,.24)] sm:h-12 sm:w-12">
        <FaEnvelopeOpenText className="text-lg sm:text-xl" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-mono text-[9px] font-black uppercase tracking-[0.18em] text-velvet/70 sm:text-[10px] sm:tracking-[0.24em]">
          special delivery
        </span>
        <span className="mt-1 block text-wrap font-display text-[clamp(1rem,5.2vw,1.35rem)] uppercase leading-[0.98] text-velvet sm:text-2xl">
          {label}
        </span>
      </span>
      <span className="relative hidden h-10 w-10 shrink-0 place-items-center rounded-full bg-white/45 text-rose shadow-inner sm:grid">
        <FaHeart className="text-base" />
        <FaStar className="absolute -right-1 -top-1 text-xs text-honey transition group-hover:scale-125" />
      </span>
    </motion.button>
  );
}
