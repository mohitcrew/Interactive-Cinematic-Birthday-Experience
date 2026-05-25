import { motion } from 'framer-motion';
import FloatingStickers from '../components/FloatingStickers.jsx';

export default function EmotionalTransition({ audio }) {
  return (
    <section className="relative overflow-hidden bg-[#0d172b] px-4 py-28 text-center">
      <FloatingStickers calm />
      <motion.div
        className="mx-auto max-w-3xl"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{
          opacity: 1,
          y: 0,
          transition: { duration: 0.8 },
        }}
        viewport={{ once: true, amount: 0.5 }}
        onViewportEnter={() => {
          audio.setEmotionalMode(true);
          audio.soft();
        }}
      >
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-honey">chaos slowing down</p>
        <h2 className="mt-4 font-display text-4xl uppercase leading-none text-cream md:text-6xl">Okay. Real message now.</h2>
        <p className="mt-6 font-note text-2xl text-cream/75">The jokes stay, but the room gets softer.</p>
      </motion.div>
    </section>
  );
}
