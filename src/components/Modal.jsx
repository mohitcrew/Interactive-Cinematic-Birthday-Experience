import { AnimatePresence, motion } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';
import AssetImage from './AssetImage.jsx';

export default function Modal({ item, onClose }) {
  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-center bg-ink/85 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative w-full max-w-3xl overflow-hidden rounded-[28px] border border-cream/20 bg-velvet p-3 shadow-2xl"
            initial={{ y: 30, scale: 0.95 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 20, scale: 0.95 }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="focus-ring absolute right-5 top-5 z-10 grid h-10 w-10 place-items-center rounded-full bg-ink/70 text-cream hover:bg-warning"
              aria-label="Close modal"
            >
              <FaTimes />
            </button>
            <AssetImage asset={item} ratio="aspect-[16/10]" className="w-full rounded-[20px]" />
            {(item.caption || item.alt) && (
              <div className="p-4 font-note text-xl text-cream">{item.caption || item.alt}</div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
