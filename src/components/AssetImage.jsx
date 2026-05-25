import { motion } from 'framer-motion';
import { FaImage } from 'react-icons/fa';

const VIDEO_EXTENSIONS = ['.mp4', '.webm', '.mov', '.m4v', '.ogg'];

const isVideoAsset = (asset) => {
  if (!asset?.src) return false;
  if (asset.type === 'video' || asset.mediaType === 'video') return true;
  const source = asset.src.toLowerCase();
  return VIDEO_EXTENSIONS.some((extension) => source.includes(extension));
};

export default function AssetImage({ asset, className = '', ratio = 'aspect-[4/5]', index = 0 }) {
  return (
    <motion.div
      className={`${ratio} ${className} relative overflow-hidden bg-[radial-gradient(circle_at_20%_18%,rgba(240,198,232,.82),transparent_28%),radial-gradient(circle_at_80%_18%,rgba(198,181,255,.55),transparent_28%),linear-gradient(135deg,rgba(250,222,230,.94),rgba(212,200,255,.64)_55%,rgba(255,238,245,.82))]`}
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.035, 0.25) }}
    >
      {asset?.src ? (
        isVideoAsset(asset) ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={asset.src}
            aria-label={asset.alt || 'Kukkaaa memory'}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
          />
        ) : (
          <img
            className="absolute inset-0 h-full w-full object-cover"
            src={asset.src}
            alt={asset.alt || 'Kukkaaa memory'}
            loading="lazy"
            decoding="async"
          />
        )
      ) : (
        <div className="absolute inset-0 grid place-items-center text-center text-velvet/80">
          <div>
            <FaImage className="mx-auto mb-2 text-2xl" />
            <p className="font-mono text-[10px] uppercase tracking-[0.2em]">Cloudinary slot</p>
          </div>
        </div>
      )}
    </motion.div>
  );
}
