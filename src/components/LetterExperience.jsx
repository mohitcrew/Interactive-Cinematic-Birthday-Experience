import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useRef, useState } from 'react';
import { FaHeart } from 'react-icons/fa';

function useChars(text) {
  // split into unicode-aware characters
  return useMemo(() => Array.from(text), [text]);
}

function Typewriter({ text, speed = 18, onComplete, instant = false }) {
  const chars = useChars(text);
  const [index, setIndex] = useState(instant ? chars.length : 0);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (instant) {
      setIndex(chars.length);
      return undefined;
    }

    setIndex(0);
    if (!text) return;
    const id = setInterval(() => {
      setIndex((i) => {
        if (i + 1 >= chars.length) {
          clearInterval(id);
          onCompleteRef.current && onCompleteRef.current();
          return chars.length;
        }
        return i + 1;
      });
    }, speed);
    return () => clearInterval(id);
  }, [text, speed, chars.length, instant]);

  const displayed = chars.slice(0, index);
  return (
    <span>
      {displayed.map((ch, idx) =>
        ch === '\n' ? (
          <br key={idx} />
        ) : (
          <span key={idx}>{ch}</span>
        ),
      )}
    </span>
  );
}

function FloatingHearts({ count = 8 }) {
  const items = Array.from({ length: count });
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {items.map((_, i) => {
        const left = `${10 + (i * 13) % 80}%`;
        const delay = (i % 5) * 0.6;
        const size = 12 + (i % 4) * 6;
        return (
          <motion.div
            key={i}
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: -120 - Math.random() * 80, opacity: [0, 1, 0.9, 0] }}
            transition={{ repeat: Infinity, duration: 6 + Math.random() * 4, delay }}
            style={{ left }}
            className="absolute"
          >
            <div
              style={{ width: size, height: size }}
              className="rounded-full bg-gradient-to-br from-rose to-honey text-cream grid place-items-center shadow-sm"
            >
              <FaHeart className="text-xs" />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export default function LetterExperience({ open, onClose, audio }) {
  const [stage, setStage] = useState('idle'); // idle, opening, revealing, done
  const [revealed, setRevealed] = useState(false);
  const paragraphs = [
    `Heyy Kukkaaa pillaaaa, 💖`,
    `It’s honestly funny how we met as complete strangers… 🌍\nand now somehow you became family ❤️`,
    `At first, we were just random people talking normally, and then one day you started calling me “brother” 🫂\nThat time I was trying to build my art page and post reels 🎨📱, and even when we were not that close, you still supported me, encouraged me, and stayed beside me like a real sister ✨`,
    `Slowly everything changed 🌸`,
    `Random talks became endless conversations 📞\nJokes became memories 😂\nNicknames became our language 🤭\nDaily calls, random fights 😤, movie nights 🎬, emotional talks 💭, sharing every good and bad moment — everything slowly made this bond special 💖`,
    `From strangers…\nto friends…\nto brother and sister ❤️`,
    `No matter how much I roast you 😌, irritate you 😭, or annoy you every single day 🤏, just know one thing…`,
    `I’ll always be there for you, Kukkaaa Pillaaaaa ❤️✨`,
    `Keep smiling 😊\nKeep being the same chaotic, funny, caring person 🌈`,
    `And thank you for becoming such an important part of my life in such a short time 🫶`,
    `This website is just a small gift from your annoying brother 💻🎁❤️`,
    `Once again…\n\nHappy Birthday Nannaaaa 🎂🎉💖`,
  ];

  useEffect(() => {
    if (open) {
      setStage(revealed ? 'done' : 'idle');
      // enable gentle ambient synth music if audio manager exists
      try {
        audio?.setEmotionalMode && audio.setEmotionalMode(true);
        audio?.setEnabled && audio.setEnabled(true);
      } catch {}
    } else {
      setStage('idle');
      try {
        audio?.setEmotionalMode && audio.setEmotionalMode(false);
        audio?.stopMusic && audio.stopMusic();
        audio?.fadeLoopTo && audio.fadeLoopTo('bgLoop', 0.35, 900);
      } catch {}
    }
  }, [open, audio, revealed]);

  useEffect(() => {
    if (stage === 'done') {
      // calm the music slightly
      try {
        audio?.setEmotionalMode && audio.setEmotionalMode(false);
        audio?.stopMusic && audio.stopMusic();
        // restore site background loop to normal volume
        audio?.fadeLoopTo && audio.fadeLoopTo('bgLoop', 0.35, 1200);
      } catch {}
    }
  }, [stage, audio]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-60 grid place-items-center bg-ink/85 p-6 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onClose && onClose()}
        >
          <div className="relative w-full max-w-3xl">
            <FloatingHearts count={10} />
            <motion.div
              initial={{ scale: 0.96, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.98, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative mx-auto"
            >
              {/* Envelope scene */}
              <div className="relative">
                <motion.div layoutId="final-heart" className="absolute right-4 top-4 hidden" />
                <motion.div
                  className="mx-auto mb-6 flex h-48 w-64 items-center justify-center"
                  animate={stage === 'idle' ? { y: [0, -8, 0] } : { y: 0 }}
                  transition={{ duration: 3, repeat: stage === 'idle' ? Infinity : 0 }}
                >
                  <div className="relative">
                    {/* envelope body */}
                    <motion.div
                      className="relative h-40 w-60 rounded-2xl bg-gradient-to-br from-rose/10 to-honey/8 shadow-lg border border-cream/10"
                      initial={{ rotateX: 0 }}
                    >
                      {/* flap */}
                      <motion.div
                        className="absolute left-0 right-0 top-0 mx-auto h-24 w-56 origin-top-center rounded-t-2xl bg-gradient-to-br from-rose/40 to-honey/40 border-b border-cream/10"
                        initial={{ rotateX: 0 }}
                        animate={stage === 'opening' || stage === 'revealing' ? { rotateX: -180 } : { rotateX: 0 }}
                        transition={{ duration: 0.9 }}
                      />
                      {/* wax seal */}
                      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose/80 p-2 shadow-inner">
                        <div className="h-6 w-6 rounded-full bg-gradient-to-br from-rose to-honey grid place-items-center text-velvet">❤</div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>

                {/* Open Button */}
                {stage === 'idle' && (
                  <div className="flex items-center justify-center">
                    <motion.button
                      onClick={() => {
                        setStage('opening');
                        setTimeout(() => setStage('revealing'), 1100);
                        // small sfx via audio manager and audio crossfade
                        try {
                          // play opening SFX regardless of global enabled (user gesture)
                          audio?.playSample && audio.playSample('letterOpen', { volume: 0.9, force: true });
                          // fade down site background loop and start emotional synth music
                          audio?.fadeLoopTo && audio.fadeLoopTo('bgLoop', 0.08, 900);
                          audio?.setEmotionalMode && audio.setEmotionalMode(true);
                          audio?.startMusic && audio.startMusic();
                        } catch {}
                      }}
                      whileTap={{ scale: 0.96 }}
                      className="focus-ring inline-flex items-center gap-3 rounded-full bg-gradient-to-br from-rose to-honey px-5 py-3 text-cream shadow-lg"
                    >
                      <FaHeart className="text-lg" />
                      <span className="font-display">Open Letter 💌</span>
                    </motion.button>
                  </div>
                )}

                {/* Paper / Letter reveal */}
                {(stage === 'revealing' || stage === 'done' || revealed) && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.9 }}
                    className="mx-auto mt-4 w-[min(680px,92vw)] rounded-2xl bg-cream/5 p-8 shadow-2xl border border-cream/10"
                  >
                    <div className="space-y-4 text-cream">
                      <p className="text-base leading-relaxed">
                        <Typewriter
                          text={`Heyy Kukkaaa pillaaaa, 💖\n\nIt’s honestly funny how we met as complete strangers… 🌍\nand now somehow you became family ❤️\n\nAt first, we were just random people talking normally, and then one day you started calling me “brother” 🫂\nThat time I was trying to build my art page and post reels 🎨📱, and even when we were not that close, you still supported me, encouraged me, and stayed beside me like a real sister ✨\n\nSlowly everything changed 🌸\n\nRandom talks became endless conversations 📞\nJokes became memories 😂\nNicknames became our language 🤭\nDaily calls, random fights 😤, movie nights 🎬, emotional talks 💭, sharing every good and bad moment — everything slowly made this bond special 💖\n\nFrom strangers…\nto friends…\nto brother and sister ❤️\n\nNo matter how much I roast you 😌, irritate you 😭, or annoy you every single day 🤏, just know one thing…\n\nI’ll always be there for you, Kukkaaa Pillaaaaa ❤️✨\n\nKeep smiling 😊\nKeep being the same chaotic, funny, caring person 🌈\n\nAnd thank you for becoming such an important part of my life in such a short time 🫶\n\nThis website is just a small gift from your annoying brother 💻🎁❤️\n\nOnce again…\n\nHappy Birthday Nannaaaa 🎂🎉💖`}
                          speed={18}
                          instant={revealed || stage === 'done'}
                          onComplete={() => {
                            setRevealed(true);
                            setStage('done');
                          }}
                        />
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* final effects */}
                {stage === 'done' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 text-center text-cream/90">
                    <p className="text-lg font-semibold">Made with chaos, memories, and lots of irritation 💖</p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
