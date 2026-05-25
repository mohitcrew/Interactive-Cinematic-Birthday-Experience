import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaHeart, FaHome, FaBars, FaTimes } from 'react-icons/fa';
import { navItems } from '../data/content.js';
import { useActiveSection } from '../hooks/useActiveSection.js';
import VolumeButton from './VolumeButton.jsx';

export default function Navbar({ audio, visible }) {
  const active = useActiveSection(navItems.map((item) => item.id));
  const [open, setOpen] = useState(false);

  if (!visible) return null;

  return (
    <motion.nav
      className="fixed left-0 right-0 top-3 z-50 px-3"
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 120, damping: 18 }}
    >
      <div className="glass mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-full px-3 py-2 relative">
        <div className="flex items-center gap-2">
          <a
            href="#home"
            className="focus-ring grid h-10 w-10 shrink-0 place-items-center rounded-full bg-honey text-velvet"
            aria-label="Home"
          >
            <FaHome />
          </a>
          <div className="no-scrollbar hidden flex-1 gap-1 overflow-x-auto md:flex">
            {navItems.slice(1).map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                title={item.tip}
                className={`focus-ring relative whitespace-nowrap rounded-full px-3 py-2 text-xs font-bold transition md:px-4 ${
                  active === item.id ? 'bg-cream text-velvet' : 'text-cream/80 hover:bg-rose/35 hover:text-cream'
                }`}
                onClick={() => audio.click()}
              >
                {item.id === 'final' && <FaHeart className="mr-1 inline text-warning" />}
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <VolumeButton audio={audio} compact className="bg-velvet/80 p-1" />
          </div>

          <button
            type="button"
            className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full bg-transparent text-cream md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((s) => !s)}
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile dropdown menu */}
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className="absolute left-3 right-3 top-full z-40 mt-2 rounded-lg bg-velvet/80 p-3 shadow-xl backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-2">
              {navItems.slice(1).map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  title={item.tip}
                  className={`focus-ring block rounded-md px-3 py-2 text-sm font-semibold ${
                    active === item.id ? 'bg-cream text-velvet' : 'text-cream/80 hover:bg-rose/35 hover:text-cream'
                  }`}
                  onClick={() => {
                    audio.click();
                    setOpen(false);
                  }}
                >
                  {item.id === 'final' && <FaHeart className="mr-2 inline text-warning" />}
                  {item.label}
                </a>
              ))}
              <div className="border-t border-cream/10 pt-2">
                <div className="flex items-center justify-center">
                  <VolumeButton audio={audio} compact className="bg-velvet/80 p-1" />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
