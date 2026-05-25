import { motion } from 'framer-motion';

export default function SectionShell({ id, eyebrow, title, children, className = '', calm = false }) {
  return (
    <section id={id} className={`section-pad relative overflow-hidden ${className}`}>
      <div className="absolute inset-0 -z-10 opacity-70">
        <div className={`absolute left-[-12rem] top-20 h-96 w-96 rounded-full blur-3xl ${calm ? 'bg-[#d8c9ff]/20' : 'bg-[#ffb1c2]/24'}`} />
        <div className={`absolute bottom-10 right-[-10rem] h-80 w-80 rounded-full blur-3xl ${calm ? 'bg-[#ffdbe7]/18' : 'bg-[#f7c873]/18'}`} />
      </div>
      <div className="mx-auto w-full max-w-[min(96rem,calc(100vw-1rem))]">
        {(eyebrow || title) && (
          <motion.div
            className="mb-8 max-w-3xl"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            {eyebrow && <p className="mb-3 font-mono text-xs uppercase tracking-[0.35em] text-honey">{eyebrow}</p>}
            {title && <h2 className="font-display text-4xl uppercase leading-none text-cream md:text-6xl">{title}</h2>}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
