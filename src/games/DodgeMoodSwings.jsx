import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useRef, useState } from 'react';
import AssetImage from '../components/AssetImage.jsx';
import { cloudinaryAssets, pickAssets } from '../data/assets.js';
import { clamp, sample } from '../utils/random.js';

const mediaPools = {
  funny: pickAssets(cloudinaryAssets.catchGame.funny, 8),
  roast: pickAssets(cloudinaryAssets.roasts, 6),
  cursed: pickAssets(cloudinaryAssets.catchGame.rare, 4),
  legendary: pickAssets(cloudinaryAssets.catchGame.legendary, 2),
  cute: pickAssets(cloudinaryAssets.catchGame.cute, 5),
  wholesome: pickAssets(cloudinaryAssets.memories.wholesomeMoments, 3),
};

const dangerPool = [
  { key: 'k', label: 'K.', score: 0, lives: 1, mood: 34, size: 94, legendary: true, tone: 'from-warning to-rose', good: false, pool: mediaPools.cursed },
  { key: 'fine', label: 'Fine.', score: 0, lives: 1, mood: 18, size: 74, tone: 'from-rose to-[#ff9ab2]', good: false, pool: mediaPools.wholesome },
  { key: 'angry', label: '😡', score: 0, lives: 1, mood: 18, size: 70, tone: 'from-[#ff6a88] to-warning', good: false, pool: mediaPools.cursed },
  { key: 'slipper', label: '🥿', score: 0, lives: 1, mood: 16, size: 74, tone: 'from-[#ffc6d6] to-[#ee8aa4]', good: false, pool: mediaPools.cute },
  { key: 'seen', label: '👁️', score: 0, lives: 1, mood: 14, size: 66, tone: 'from-[#ffb0c3] to-[#d89cff]', good: false, pool: mediaPools.wholesome },
  { key: 'popup', label: '⚠️', score: 0, lives: 1, mood: 20, size: 68, tone: 'from-honey to-warning', good: false, pool: mediaPools.cute },
];

const bonusPool = [
  { key: 'choco', label: '🍫', score: 15, mood: 10, size: 64, tone: 'from-[#ffd6e7] to-[#f7c873]', good: true, pool: mediaPools.funny },
  { key: 'fries', label: '🍟', score: 15, mood: 8, size: 64, tone: 'from-[#ffe1b7] to-honey', good: true, pool: mediaPools.roast },
  { key: 'coffee', label: '☕', score: 15, mood: 12, size: 64, tone: 'from-[#f0d7ff] to-[#c2b7ff]', good: true, pool: mediaPools.cursed },
  { key: 'compliment', label: '💖', score: 20, mood: 16, size: 64, tone: 'from-[#ffd9e8] to-[#f5a7d8]', good: true, pool: mediaPools.wholesome },
  { key: 'meme', label: '😂', score: 15, mood: 12, size: 64, tone: 'from-[#ffe9b2] to-[#ffd36d]', good: true, pool: mediaPools.funny },
  { key: 'sticker', label: '🌸', score: 10, mood: 14, size: 64, tone: 'from-[#f1d7ff] to-[#ffbfd6]', good: true, pool: mediaPools.cute },
];

const floatingMessages = [
  'Mood saved',
  'Combo up!',
  'Ouch!',
  'Certified chaos',
  'Legendary damage',
  'Soft mode engaged',
];

const randomX = () => 8 + Math.random() * 76;

export default function DodgeMoodSwings({ audio }) {
  const boardRef = useRef(null);
  const itemsRef = useRef([]);
  const tickRef = useRef(0);
  const spawnRef = useRef(0);
  const elapsedRef = useRef(0);
  const playerRef = useRef(50);
  const comboRef = useRef(0);
  const livesRef = useRef(3);
  const scoreRef = useRef(0);
  const highScoreRef = useRef(0);
  const moodRef = useRef(100);
  const gameOverRef = useRef(false);

  const [items, setItems] = useState([]);
  const [playerX, setPlayerX] = useState(50);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [mood, setMood] = useState(100);
  const [combo, setCombo] = useState(0);
  const [session, setSession] = useState(0);
  const [started, setStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [shake, setShake] = useState(false);
  const [popups, setPopups] = useState([]);

  const comboMultiplier = useMemo(() => Math.max(1, Math.min(6, Math.floor(combo / 3) + 1)), [combo]);
  const rageMode = mood <= 35 || combo >= 8 || lives <= 1;
  const softMode = mood >= 72 && lives === 3 && !rageMode;

  useEffect(() => {
    highScoreRef.current = Number(window.localStorage.getItem('kukkaaa-dodge-highscore') || 0);
    setHighScore(highScoreRef.current);
  }, []);

  useEffect(() => {
    window.localStorage.setItem('kukkaaa-dodge-highscore', String(highScore));
    highScoreRef.current = highScore;
  }, [highScore]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (gameOverRef.current) return;
      const step = event.shiftKey ? 8 : 5;
      if (event.key === 'ArrowLeft' || event.key === 'a' || event.key === 'A') setPlayerX((value) => clamp(value - step, 8, 92));
      if (event.key === 'ArrowRight' || event.key === 'd' || event.key === 'D') setPlayerX((value) => clamp(value + step, 8, 92));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    playerRef.current = playerX;
  }, [playerX]);

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  useEffect(() => {
    if (!started || gameOver) {
      gameOverRef.current = true;
      return undefined;
    }

    gameOverRef.current = false;
    const timer = window.setInterval(() => {
      const board = boardRef.current;
      if (!board || gameOverRef.current) return;

      const boardHeight = board.clientHeight;
      tickRef.current += 1;
      elapsedRef.current += 0.028;

      const moodDrain = rageMode ? 0.1 : softMode ? 0.025 : 0.055;
      moodRef.current = clamp(moodRef.current - moodDrain, 0, 100);
      setMood(moodRef.current);

      const spawnDelay = clamp((softMode ? 860 : 760) - elapsedRef.current * 10 - scoreRef.current * 1.1 - comboRef.current * 7 - (rageMode ? 120 : 0), 320, 860);
      if (performance.now() - spawnRef.current > spawnDelay) {
        const spawnCount = scoreRef.current > 60 ? 3 : scoreRef.current > 20 ? 2 : 1;
        const spawned = Array.from({ length: spawnCount }, () => {
          const dangerWeight = rageMode ? 0.72 : softMode ? 0.42 : 0.56;
          const isDanger = Math.random() < dangerWeight;
          const base = isDanger ? sample(dangerPool) : sample(bonusPool);
          const legendary = isDanger && base.key === 'k' ? 1 : 0;
          return {
            id: crypto.randomUUID(),
            x: randomX(),
            y: -120,
            speed: clamp((isDanger ? 1.8 : 1.5) + elapsedRef.current * 0.004 + (rageMode ? 0.55 : 0), 1.4, 3.25),
            item: base,
            danger: isDanger,
            legendary,
            asset: sample(base.pool),
          };
        });
        itemsRef.current = [...itemsRef.current, ...spawned].slice(-18);
        setItems(itemsRef.current);
        spawnRef.current = performance.now();
      }

      const playerY = boardHeight - 92;
      const playerWidth = 14;
      const nextItems = [];
      const effects = [];

      itemsRef.current.forEach((item) => {
        const nextY = item.y + item.speed * (rageMode ? 2.9 : softMode ? 2.4 : 2.6);
        const collisionBand = nextY + item.item.size >= playerY - 18 && nextY <= playerY + 42;
        const horizontalHit = Math.abs(item.x - playerRef.current) <= (item.item.legendary ? 10 : 11 + playerWidth / 2);

        if (collisionBand && horizontalHit) {
          if (item.danger) {
            const penalty = item.item.key === 'k' ? 2 : 1;
            livesRef.current = Math.max(0, livesRef.current - penalty);
            setLives(livesRef.current);
            comboRef.current = 0;
            setCombo(0);
            moodRef.current = clamp(moodRef.current - item.item.mood, 0, 100);
            setMood(moodRef.current);
            scoreRef.current = Math.max(0, scoreRef.current - 4);
            setScore(scoreRef.current);
            effects.push({ id: item.id, text: item.item.key === 'k' ? 'K. DETECTED' : 'Emotional damage', danger: true });
            setShake(true);
            window.setTimeout(() => setShake(false), 220);
            item.item.key === 'k' ? audio.glitch() : audio.meme();
            if (livesRef.current <= 0) {
              gameOverRef.current = true;
              setGameOver(true);
            }
          } else {
            comboRef.current += 1;
            setCombo(comboRef.current);
            const multiplier = Math.max(1, Math.min(6, Math.floor(comboRef.current / 3) + 1));
            const gained = item.item.score * multiplier;
            scoreRef.current += gained;
            setScore(scoreRef.current);
            moodRef.current = clamp(moodRef.current + item.item.mood, 0, 100);
            setMood(moodRef.current);
            effects.push({ id: item.id, text: `+${gained} x${multiplier}`, danger: false });
            item.item.key === 'compliment' ? audio.soft() : audio.arcade();
          }
          if (scoreRef.current > highScoreRef.current) setHighScore(scoreRef.current);
          return;
        }

        if (nextY < boardHeight + 140) {
          nextItems.push({ ...item, y: nextY });
        }
      });

      itemsRef.current = nextItems;
      setItems(nextItems);
      if (effects.length) {
        setPopups((value) => [...value, ...effects].slice(-6));
        window.setTimeout(() => setPopups((value) => value.slice(0, -effects.length)), 700);
      }
    }, 28);

    return () => window.clearInterval(timer);
  }, [audio, combo, gameOver, mood, rageMode, score, session, softMode, started]);

  const movePlayer = (clientX) => {
    const board = boardRef.current;
    if (!board || gameOverRef.current) return;
    const rect = board.getBoundingClientRect();
    const nextX = clamp(((clientX - rect.left) / rect.width) * 100, 8, 92);
    setPlayerX(nextX);
  };

  const resetGame = () => {
    itemsRef.current = [];
    tickRef.current = 0;
    spawnRef.current = performance.now();
    elapsedRef.current = 0;
    playerRef.current = 50;
    comboRef.current = 0;
    livesRef.current = 3;
    scoreRef.current = 0;
    moodRef.current = 100;
    setItems([]);
    setPlayerX(50);
    setScore(0);
    setLives(3);
    setCombo(0);
    setMood(100);
    setGameOver(false);
    setShake(false);
    setPopups([]);
    setSession((value) => value + 1);
    setStarted(false);
    audio.click();
  };

  const moodLabel = mood >= 70 ? 'Soft mode' : mood >= 40 ? 'Warning mode' : mood > 10 ? 'Danger mode' : 'Rage mode';

  return (
    <div className={`glass overflow-hidden rounded-[30px] p-4 ${rageMode ? 'border-warning/60 bg-[linear-gradient(180deg,rgba(255,90,125,.18),rgba(58,13,32,.75))]' : 'bg-[linear-gradient(180deg,rgba(255,245,248,.1),rgba(44,16,37,.62))]'}`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-honey">Dodge Mood Swings</p>
          <h3 className="font-display text-3xl uppercase text-cream md:text-4xl">Avoid the K. Messages</h3>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm font-mono sm:grid-cols-5">
          <span className="rounded-full bg-cream px-3 py-2 text-velvet">Score {score}</span>
          <span className="rounded-full bg-honey/20 px-3 py-2 text-honey">High {highScore}</span>
          <span className="rounded-full bg-rose/20 px-3 py-2 text-cream">Lives {lives}</span>
          <span className="rounded-full bg-arcade/20 px-3 py-2 text-arcade">Mood x{comboMultiplier}</span>
          <span className="rounded-full bg-[#f2d6ff]/20 px-3 py-2 text-[#f2d6ff]">{moodLabel}</span>
        </div>
      </div>

      <div className="mb-4 grid gap-2 sm:grid-cols-[1.2fr_.8fr]">
        <div className="rounded-[24px] border border-white/10 bg-black/10 p-3">
          <div className="mb-2 flex items-center justify-between text-xs font-mono uppercase tracking-[0.22em] text-cream/75">
            <span>Mood Stability</span>
            <span>{Math.round(mood)}%</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className={`h-full rounded-full ${rageMode ? 'bg-gradient-to-r from-warning via-rose to-[#ff5a7f]' : softMode ? 'bg-gradient-to-r from-[#ffd9e8] via-[#f7c873] to-[#d8c9ff]' : 'bg-gradient-to-r from-arcade via-honey to-[#c2b7ff]'}`}
              animate={{ width: `${mood}%` }}
              transition={{ duration: 0.35 }}
            />
          </div>
        </div>
        <div className="rounded-[24px] border border-white/10 bg-black/10 p-3">
          <div className="mb-2 flex items-center justify-between text-xs font-mono uppercase tracking-[0.22em] text-cream/75">
            <span>Combo Meter</span>
            <span>x{comboMultiplier}</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#ffd8e6] via-[#f7c873] to-[#d8c9ff]"
              animate={{ width: `${Math.min(100, combo * 12)}%` }}
              transition={{ duration: 0.3 }}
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
        <div className={`absolute inset-0 transition ${rageMode ? 'bg-[radial-gradient(circle_at_50%_40%,rgba(255,60,90,.26),transparent_38%)]' : softMode ? 'bg-[radial-gradient(circle_at_50%_40%,rgba(247,200,115,.14),transparent_42%)]' : ''}`} />

        <div className="pointer-events-none absolute left-0 top-0 z-10 p-3 sm:p-4">
          <div className="rounded-full border border-white/10 bg-black/25 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.26em] text-cream/75 backdrop-blur">
            {rageMode ? 'rage mode' : softMode ? 'soft mode' : 'neutral chaos'}
          </div>
        </div>

        <AnimatePresence>
          {popups.map((popup) => (
            <motion.div
              key={popup.id + popup.text}
              className={`pointer-events-none absolute left-1/2 top-[18%] z-20 -translate-x-1/2 rounded-full px-4 py-2 font-display text-lg uppercase ${popup.danger ? 'bg-warning text-cream' : 'bg-cream text-velvet'}`}
              initial={{ opacity: 0, y: 20, scale: 0.7 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              transition={{ duration: 0.35 }}
            >
              {popup.text}
            </motion.div>
          ))}
        </AnimatePresence>

        {items.map((item) => (
          <motion.div
            key={item.id}
            className={`absolute z-10 grid place-items-center rounded-[24px] border text-center shadow-[0_18px_30px_rgba(0,0,0,.24)] ${item.danger ? 'border-white/12 text-cream' : 'border-white/10 text-velvet'} ${item.legendary ? 'shadow-[0_0_45px_rgba(247,200,115,.45)]' : ''}`}
            style={{ left: `${item.x}%`, top: `${item.y}px`, width: `${item.item.size}px`, height: `${item.item.size}px` }}
            animate={{ scale: item.legendary ? [1, 1.08, 1] : [1, 1.03, 1], rotate: item.danger ? [0, 8, -6, 0] : [0, -5, 5, 0] }}
            transition={{ duration: item.legendary ? 1.2 : 2.2, repeat: Infinity }}
          >
            <AssetImage asset={item.asset} ratio="aspect-square" className="w-full rounded-[24px]" />
            <div className={`pointer-events-none absolute inset-0 rounded-[24px] bg-gradient-to-br ${item.item.tone} ${item.legendary ? 'opacity-20 animate-gentle-pulse' : 'opacity-12'} ${item.danger ? 'mix-blend-screen' : ''}`} />
            <div className="pointer-events-none absolute bottom-1 left-1/2 z-10 -translate-x-1/2 rounded-full bg-black/30 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.18em] text-cream backdrop-blur">
              {item.item.key === 'k' ? 'legendary' : item.danger ? 'damage' : 'bonus'}
            </div>
          </motion.div>
        ))}

        <motion.div
          className="absolute bottom-4 z-20 h-16 w-20 -translate-x-1/2 rounded-[24px] border border-white/20 bg-gradient-to-b from-[#ffe2ec] via-[#f7c873] to-[#d8c9ff] shadow-[0_0_32px_rgba(255,220,235,.32)]"
          style={{ left: `${playerX}%` }}
          animate={{ y: [0, -3, 0], scale: [1, 1.02, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="grid h-full place-items-center text-3xl">🫶</div>
        </motion.div>

        <div className="pointer-events-none absolute bottom-2 left-1/2 z-10 w-[92%] -translate-x-1/2 text-center text-xs font-mono uppercase tracking-[0.24em] text-cream/60 sm:text-sm">
          move with touch, mouse, or arrow keys
        </div>

        {!started && !gameOver && (
          <motion.div className="absolute inset-0 z-30 grid place-items-center bg-black/55 p-4 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <motion.div className="w-full max-w-lg rounded-[30px] border border-white/15 bg-[linear-gradient(180deg,rgba(255,232,240,.16),rgba(53,14,39,.9))] p-6 text-center shadow-2xl" initial={{ y: 30, scale: 0.96 }} animate={{ y: 0, scale: 1 }}>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-honey">vault escape</p>
              <h4 className="mt-3 font-display text-4xl uppercase text-cream md:text-6xl">Start the chaos</h4>
              <p className="mt-4 font-note text-2xl text-cream/80">Catch funny, roast, cursed, and legendary media. Avoid the normal stuff.</p>
              <button
                type="button"
                onClick={() => {
                  setStarted(true);
                  audio.arcade();
                }}
                className="focus-ring mt-6 rounded-full bg-cream px-6 py-3 font-display text-lg uppercase text-velvet shadow-glow transition hover:scale-105"
              >
                Start Game
              </button>
            </motion.div>
          </motion.div>
        )}

        {gameOver && (
          <motion.div
            className="absolute inset-0 z-30 grid place-items-center bg-black/60 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              className="w-full max-w-lg rounded-[30px] border border-white/15 bg-[linear-gradient(180deg,rgba(255,232,240,.16),rgba(53,14,39,.9))] p-6 text-center shadow-2xl"
              initial={{ y: 30, scale: 0.96 }}
              animate={{ y: 0, scale: 1 }}
            >
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-honey">game over</p>
              <h4 className="mt-3 font-display text-4xl uppercase text-cream md:text-6xl">Emotional Damage Detected 💀</h4>
              <p className="mt-4 font-note text-2xl text-cream/80">Final score: {score}</p>
              <p className="mt-1 font-note text-xl text-honey">Highest score: {highScore}</p>
              <button
                type="button"
                onClick={resetGame}
                className="focus-ring mt-6 rounded-full bg-cream px-6 py-3 font-display text-lg uppercase text-velvet shadow-glow transition hover:scale-105"
              >
                Replay Chaos
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
