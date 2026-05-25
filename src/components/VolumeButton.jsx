import { FaVolumeOff, FaVolumeUp } from 'react-icons/fa';

export default function VolumeButton({ audio, compact = false, className = '' }) {
  const enabled = audio?.enabled;

  return (
    <button
      type="button"
      aria-label={enabled ? 'Mute audio' : 'Unmute audio'}
      onClick={() => {
        try {
          audio?.setEnabled && audio.setEnabled(!enabled);
        } catch {}
      }}
      className={`focus-ring inline-flex items-center justify-center rounded-full bg-transparent text-cream transition hover:scale-105 hover:bg-cream/10 ${compact ? 'h-8 w-8' : 'h-10 w-10'} ${className}`}
    >
      {enabled ? <FaVolumeUp /> : <FaVolumeOff />}
    </button>
  );
}
