import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useRef, useState } from 'react';
import { clamp, sample } from '../utils/random.js';

const goodFood = [
  { key: 'fries', emoji: '🍟', label: 'fries', hunger: 10, score: 8, size: 62, tone: 'from-[#ffe0b2] to-honey' },
  { key: 'burger', emoji: '🍔', label: 'burger', hunger: 14, score: 10, size: 64, tone: 'from-[#ffd3d9] to-[#f7c873]' },
  { key: 'coffee', emoji: '☕', label: 'coffee', hunger: 8, score: 9, size: 62, tone: 'from-[#d7c8ff] to-[#c2b7ff]' },
  { key: 'pizza', emoji: '🍕', label: 'pizza', hunger: 16, score: 12, size: 64, tone: 'from-[#ffd9e8] to-[#ffb0c3]' },
  { key: 'icecream', emoji: '🍨', label: 'ice cream', hunger: 12, score: 10, size: 62, tone: 'from-[#e9dcff] to-[#f4cde1]' },
  { key: 'chocolate', emoji: '🍫', label: 'chocolate', hunger: 10, score: 9, size: 62, tone: 'from-[#ffe1b7] to-[#f0c8a2]' },
  { key: 'noodles', emoji: '🍜', label: 'noodles', hunger: 13, score: 11, size: 64, tone: 'from-[#ffe6f1] to-[#f7c873]' },
];

const badFood = [
  { key: 'plate', emoji: '🍽️', label: 'empty plate', hunger: -10, score: -4, chaos: 8, size: 62, tone: 'from-[#f3dce8] to-[#d8c9ff]' },
  { key: 'salad', emoji: '🥗', label: 'boring salad', hunger: -8, score: -3, chaos: 6, size: 62, tone: 'from-[#cce7cf] to-[#a8d8a2]' },
  { key: 'expired', emoji: '☠️', label: 'expired food', hunger: -14, score: -6, chaos: 14, size: 62, tone: 'from-[#f0b0c0] to-[#ff8da1]' },
  { key: 'text', emoji: '📱', label: 'dry text', hunger: -8, score: -4, chaos: 10, size: 62, tone: 'from-[#dccfff] to-[#c7b5ff]' },
  { key: 'damage', emoji: '💀', label: 'emotional damage', hunger: -12, score: -6, chaos: 12, size: 66, tone: 'from-[#ffb1c2] to-[#ff6d8e]' },
];

const chaosLines = [
  'YOU FORGOT TO FEED KUKKAAA 💀',
  'Chaos mode activated',
  'Emergency snack protocol',
  'Hunger levels are illegal',
];

const randomX = () => 8 + Math.random() * 76;

export default function FeedKukkaaa({ audio }) {
  const boardRef = useRef(null);
  const itemsRef = useRef([]);
  const lastTickRef = useRef(0);
  const spawnRef = useRef(0);
  const elapsedRef = useRef(0);
  const playerRef = useRef(50);
  const scoreRef = useRef(0);
  const comboRef = useRef(0);
  const hungerRef = useRef(100);
  const chaosRef = useRef(0);

  const [items, setItems] = useState([]);
  const [playerX, setPlayerX] = useState(50);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [hunger, setHunger] = useState(100);
  const [chaos, setChaos] = useState(0);
  const [session, setSession] = useState(0);
  const [popups, setPopups] = useState([]);
  const [shake, setShake] = useState(false);

  const chaosMode = hunger <= 0 || chaos >= 70;
  const moodState = hunger > 70 ? 'happy' : hunger > 40 ? 'warning' : hunger > 10 ? 'danger' : 'chaos';
  const comboMultiplier = useMemo(() => Math.max(1, Math.min(6, Math.floor(combo / 3) + 1)), [combo]);
  const topBarTone = chaosMode ? 'from-warning via-rose to-[#ff5a7f]' : moodState === 'danger' ? 'from-[#ffb1c2] via-warning to-[#f7c873]' : moodState === 'warning' ? 'from-[#ffe4ae] via-honey to-[#d8c9ff]' : 'from-[#ffdbe7] via-[#f7c873] to-[#d8c9ff]';

  useEffect(() => {
    setHighScore(Number(window.localStorage.getItem('kukkaaa-feed-highscore') || 0));
  }, []);

  useEffect(() => {
    window.localStorage.setItem('kukkaaa-feed-highscore', String(highScore));
  }, [highScore]);

  useEffect(() => {
    playerRef.current = playerX;
  }, [playerX]);

  useEffect(() => {
    const onKeyDown = (event) => {
      const step = event.shiftKey ? 8 : 5;
      if (event.key === 'ArrowLeft' || event.key === 'a' || event.key === 'A') setPlayerX((value) => clamp(value - step, 8, 92));
      if (event.key === 'ArrowRight' || event.key === 'd' || event.key === 'D') setPlayerX((value) => clamp(value + step, 8, 92));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const board = boardRef.current;
      if (!board) return;

      const boardHeight = board.clientHeight;
        const hungerDrain = chaosMode ? 0.38 : moodState === 'danger' ? 0.18 : moodState === 'warning' ? 0.1 : 0.06;
      const nextHunger = clamp(hungerRef.current - hungerDrain, 0, 100);
      hungerRef.current = nextHunger;
      setHunger(nextHunger);

      const nextChaos = clamp(chaosRef.current - (chaosMode ? 0.08 : 0.22), 0, 100);
      chaosRef.current = nextChaos;
      setChaos(nextChaos);

      elapsedRef.current += 1;
        const spawnDelay = clamp((chaosMode ? 520 : 920) - elapsedRef.current * 1.1 - scoreRef.current * 1.1, 320, 920);
      if (performance.now() - spawnRef.current > spawnDelay) {
        const spawnCount = chaosMode ? 2 : 1;
        const spawned = Array.from({ length: spawnCount }, () => {
          const goodChance = chaosMode ? 0.48 : moodState === 'happy' ? 0.72 : moodState === 'warning' ? 0.64 : 0.56;
          const isGood = Math.random() < goodChance;
          const base = isGood ? sample(goodFood) : sample(badFood);
          return {
            id: crypto.randomUUID(),
            x: randomX(),
            y: -120,
            speed: clamp((isGood ? 1.7 : 2.0) + elapsedRef.current * 0.005 + (chaosMode ? 0.65 : moodState === 'danger' ? 0.28 : 0), 1.5, 3.2),
            item: base,
            good: isGood,
          };
        });
        itemsRef.current = [...itemsRef.current, ...spawned].slice(-20);
        setItems(itemsRef.current);
        spawnRef.current = performance.now();
      }

      const playerY = boardHeight - 92;
      const nextItems = [];
      const effects = [];

      itemsRef.current.forEach((item) => {
        const nextY = item.y + item.speed * (chaosMode ? 3.2 : moodState === 'danger' ? 2.8 : 2.5);
        const collisionBand = nextY + item.item.size >= playerY - 18 && nextY <= playerY + 42;
        const horizontalHit = Math.abs(item.x - playerRef.current) <= 12;

        if (collisionBand && horizontalHit) {
          if (item.good) {
            const gained = item.item.score * comboMultiplier;
            scoreRef.current += gained;
            setScore(scoreRef.current);
            comboRef.current += 1;
            setCombo(comboRef.current);
            hungerRef.current = clamp(hungerRef.current + item.item.hunger, 0, 100);
            setHunger(hungerRef.current);
            chaosRef.current = clamp(chaosRef.current - 10, 0, 100);
            setChaos(chaosRef.current);
            effects.push({ id: item.id, text: `+${gained}`, danger: false });
            audio.arcade();
          } else {
            scoreRef.current = Math.max(0, scoreRef.current + item.item.score);
            setScore(scoreRef.current);
            comboRef.current = 0;
            setCombo(0);
            hungerRef.current = clamp(hungerRef.current + item.item.hunger, 0, 100);
            setHunger(hungerRef.current);
            chaosRef.current = clamp(chaosRef.current + item.item.chaos, 0, 100);
            setChaos(chaosRef.current);
            effects.push({ id: item.id, text: 'chaos spike', danger: true });
            setShake(true);
            window.setTimeout(() => setShake(false), 220);
            audio.glitch();
          }
          if (scoreRef.current > highScore) setHighScore(scoreRef.current);
          return;
        }

        if (nextY < boardHeight + 120) {
          nextItems.push({ ...item, y: nextY });
        }
      });

      itemsRef.current = nextItems;
      setItems(nextItems);
      if (effects.length) {
        setPopups((value) => [...value, ...effects].slice(-6));
        window.setTimeout(() => setPopups((value) => value.slice(0, -effects.length)), 800);
      }
    }, 32);

    return () => window.clearInterval(timer);
  }, [audio, chaos, chaosMode, comboMultiplier, highScore, moodState, session]);

  const movePlayer = (clientX) => {
    const board = boardRef.current;
    if (!board) return;
    const rect = board.getBoundingClientRect();
    const nextX = clamp(((clientX - rect.left) / rect.width) * 100, 8, 92);
    setPlayerX(nextX);
  };

  const emergencySnack = () => {
    hungerRef.current = clamp(hungerRef.current + 38, 0, 100);
    chaosRef.current = clamp(chaosRef.current - 22, 0, 100);
    setHunger(hungerRef.current);
    setChaos(chaosRef.current);
    audio.soft();
  };

  const resetGame = () => {
    itemsRef.current = [];
    lastTickRef.current = 0;
    spawnRef.current = performance.now();
    elapsedRef.current = 0;
    playerRef.current = 50;
    scoreRef.current = 0;
    comboRef.current = 0;
    hungerRef.current = 100;
    chaosRef.current = 0;
    setItems([]);
    setPlayerX(50);
    setScore(0);
    setCombo(0);
    setHunger(100);
    setChaos(0);
    setPopups([]);
    setShake(false);
    setSession((value) => value + 1);
    audio.click();
  };

  return (
    <div className={`glass overflow-hidden rounded-[30px] p-4 ${chaosMode ? 'border-warning/70 bg-[linear-gradient(180deg,rgba(255,85,110,.18),rgba(44,12,25,.82))]' : 'bg-[linear-gradient(180deg,rgba(255,245,248,.1),rgba(44,16,37,.62))]'}`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-honey">Feed The Kukkaaa</p>
          <h3 className="font-display text-3xl uppercase text-cream md:text-4xl">Hunger Survival</h3>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm font-mono sm:grid-cols-4 lg:grid-cols-5">
          <span className="rounded-full bg-cream px-3 py-2 text-velvet">Score {score}</span>
          <span className="rounded-full bg-honey/20 px-3 py-2 text-honey">High {highScore}</span>
          <span className="rounded-full bg-arcade/20 px-3 py-2 text-arcade">Combo x{comboMultiplier}</span>
          <span className="rounded-full bg-rose/20 px-3 py-2 text-cream">Mood {Math.round(hunger)}%</span>
          <span className="rounded-full bg-[#f0d7ff]/20 px-3 py-2 text-[#f0d7ff]">Chaos {Math.round(chaos)}%</span>
        </div>
      </div>

      <div className="mb-4 grid gap-2 lg:grid-cols-[1.25fr_.75fr]">
        <div className="rounded-[24px] border border-white/10 bg-black/10 p-3">
          <div className="mb-2 flex items-center justify-between text-xs font-mono uppercase tracking-[0.22em] text-cream/75">
            <span>Hunger Meter</span>
            <span>{Math.round(hunger)}%</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-white/10">
            <motion.div className={`h-full rounded-full bg-gradient-to-r ${topBarTone}`} animate={{ width: `${hunger}%` }} transition={{ duration: 0.35 }} />
          </div>
        </div>
        <div className="rounded-[24px] border border-white/10 bg-black/10 p-3">
          <div className="mb-2 flex items-center justify-between text-xs font-mono uppercase tracking-[0.22em] text-cream/75">
            <span>Status</span>
            <span>{moodState}</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className={`h-full rounded-full ${chaosMode ? 'bg-gradient-to-r from-warning via-rose to-[#ff5a7f]' : 'bg-gradient-to-r from-[#f7c873] via-[#d8c9ff] to-[#ffd9e8]'}`}
              animate={{ width: `${Math.max(8, chaosMode ? 100 : 100 - chaos)}%` }}
              transition={{ duration: 0.35 }}
            />
          </div>
        </div>
      </div>

      <div
        ref={boardRef}
        className={`relative h-[62vh] min-h-[420px] overflow-hidden rounded-[28px] border border-white/12 bg-[radial-gradient(circle_at_50%_20%,rgba(255,221,231,.22),transparent_26%),radial-gradient(circle_at_18%_12%,rgba(216,201,255,.14),transparent_28%),linear-gradient(180deg,rgba(27,10,36,.96),rgba(14,7,18,.98))] ${shake ? 'animate-soft-shake' : ''}`}
        onPointerMove={(event) => movePlayer(event.clientX)}
        onPointerDown={(event) => movePlayer(event.clientX)}
        onMouseMove={(event) => movePlayer(event.clientX)}
        onTouchStart={(event) => movePlayer(event.touches[0].clientX)}
        onTouchMove={(event) => movePlayer(event.touches[0].clientX)}
      >
        <div className={`absolute inset-0 transition ${chaosMode ? 'bg-[radial-gradient(circle_at_50%_40%,rgba(255,60,90,.28),transparent_38%)]' : hunger > 70 ? 'bg-[radial-gradient(circle_at_50%_40%,rgba(247,200,115,.12),transparent_38%)]' : ''}`} />

        <AnimatePresence>
          {popups.map((popup) => (
            <motion.div
              key={popup.id + popup.text}
              className={`pointer-events-none absolute left-1/2 top-[20%] z-20 -translate-x-1/2 rounded-full px-4 py-2 font-display text-lg uppercase ${popup.danger ? 'bg-warning text-cream' : 'bg-cream text-velvet'}`}
              initial={{ opacity: 0, y: 24, scale: 0.7 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.92 }}
              transition={{ duration: 0.35 }}
            >
              {popup.text}
            </motion.div>
          ))}
        </AnimatePresence>

        {items.map((item) => (
          <motion.div
            key={item.id}
            className={`absolute z-10 grid place-items-center rounded-[24px] border text-center shadow-[0_18px_30px_rgba(0,0,0,.24)] ${item.good ? 'border-white/10 text-velvet' : 'border-white/12 text-cream'} ${item.good ? '' : 'animate-gentle-pulse'}`}
            style={{ left: `${item.x}%`, top: `${item.y}px`, width: `${item.item.size}px`, height: `${item.item.size}px` }}
            animate={{ scale: item.good ? [1, 1.04, 1] : [1, 1.08, 1], rotate: item.good ? [0, -6, 6, 0] : [0, 10, -8, 0] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          >
            <div className={`absolute inset-0 rounded-[24px] bg-gradient-to-br ${item.item.tone} ${item.good ? 'opacity-95' : 'opacity-92'}`} />
            <div className="relative z-10 px-1 text-center font-display text-[11px] uppercase leading-tight sm:text-xs">
              <div className="text-2xl sm:text-3xl">{item.item.emoji}</div>
              <div className="mt-1 text-[8px] uppercase tracking-[0.18em] text-cream/85 sm:text-[9px]">{item.item.label}</div>
            </div>
          </motion.div>
        ))}

        <motion.div
          className="absolute bottom-4 z-20 h-16 w-20 -translate-x-1/2 rounded-[24px] border border-white/20 bg-gradient-to-b from-[#ffe2ec] via-[#f7c873] to-[#d8c9ff] shadow-[0_0_32px_rgba(255,220,235,.32)]"
          style={{ left: `${playerX}%` }}
          animate={{ y: [0, -3, 0], scale: [1, 1.02, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="grid h-full place-items-center text-3xl">🍰</div>
        </motion.div>

        <div className="pointer-events-none absolute bottom-2 left-1/2 z-10 w-[92%] -translate-x-1/2 text-center text-xs font-mono uppercase tracking-[0.24em] text-cream/60 sm:text-sm">
          collect food, dodge emotional damage, and keep hunger above zero
        </div>

        {chaosMode && (
          <motion.div className="absolute inset-0 z-30 grid place-items-center bg-black/60 p-4 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <motion.div className="w-full max-w-lg rounded-[30px] border border-white/15 bg-[linear-gradient(180deg,rgba(255,232,240,.16),rgba(53,14,39,.9))] p-6 text-center shadow-2xl" initial={{ y: 30, scale: 0.96 }} animate={{ y: 0, scale: 1 }}>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-honey">chaos mode</p>
              <h4 className="mt-3 font-display text-4xl uppercase text-cream md:text-6xl">{sample(chaosLines)}</h4>
              <p className="mt-4 font-note text-2xl text-cream/80">Hunger at {Math.round(hunger)}%</p>
              <button
                type="button"
                onClick={emergencySnack}
                className="focus-ring mt-6 rounded-full bg-cream px-6 py-3 font-display text-lg uppercase text-velvet shadow-glow transition hover:scale-105"
              >
                Emergency Snack
              </button>
              <button
                type="button"
                onClick={resetGame}
                className="focus-ring mt-3 rounded-full border border-white/20 bg-white/10 px-6 py-3 font-display text-lg uppercase text-cream transition hover:scale-105"
              >
                Replay
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
