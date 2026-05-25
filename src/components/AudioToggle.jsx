import { FaVolumeMute, FaVolumeUp } from 'react-icons/fa';

export default function AudioToggle({ audio, compact = false }) {
  const Icon = audio.enabled ? FaVolumeUp : FaVolumeMute;
  return (
    <button
      type="button"
      aria-label={audio.enabled ? 'Turn music off' : 'Turn music on'}
      onClick={() => {
        audio.toggle();
        audio.click();
      }}
      className={`focus-ring inline-flex items-center justify-center rounded-full border border-cream/20 bg-cream/10 text-cream shadow-glow transition hover:border-honey hover:bg-honey/20 ${
        compact ? 'h-10 w-10' : 'h-12 w-12'
      }`}
    >
      <Icon />
    </button>
  );
}
