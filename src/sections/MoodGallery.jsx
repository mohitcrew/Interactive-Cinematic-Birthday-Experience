import { useState } from 'react';
import AssetImage from '../components/AssetImage.jsx';
import Modal from '../components/Modal.jsx';
import SectionShell from '../components/SectionShell.jsx';
import { cloudinaryAssets, pickAssets } from '../data/assets.js';
import { moodCategories } from '../data/content.js';

export default function MoodGallery({ audio }) {
  const [active, setActive] = useState('angry');
  const [modal, setModal] = useState(null);
  const activeAssets = pickAssets(cloudinaryAssets.moodGallery[active], 9);

  return (
    <SectionShell id="gallery" eyebrow="mood evidence wall" title="Mood Gallery">
      <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
        {moodCategories.map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => {
              setActive(key);
              audio.click();
            }}
            className={`focus-ring shrink-0 rounded-full px-4 py-3 text-sm font-bold transition ${
              active === key ? 'bg-cream text-velvet' : 'bg-cream/10 text-cream hover:bg-rose/30'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="columns-2 gap-3 md:columns-3 xl:columns-4">
        {activeAssets.map((asset, index) => (
          <button
            type="button"
            key={`${active}-${index}`}
            onClick={() => {
              setModal(asset);
              audio.soft();
            }}
            className="focus-ring group mb-3 block w-full break-inside-avoid overflow-hidden rounded-[24px] border border-cream/15 bg-cream/5 text-left"
          >
            <AssetImage asset={asset} ratio={index % 3 === 0 ? 'aspect-[4/5]' : 'aspect-square'} className="w-full" index={index} />
            <p className="p-3 font-note text-base text-dusty opacity-80 transition group-hover:text-cream">{asset.caption || moodCategories.find(([key]) => key === active)?.[1]}</p>
          </button>
        ))}
      </div>
      <Modal item={modal} onClose={() => setModal(null)} />
    </SectionShell>
  );
}
