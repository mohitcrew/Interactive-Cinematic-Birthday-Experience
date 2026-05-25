import { motion } from 'framer-motion';
import AssetImage from '../components/AssetImage.jsx';
import SectionShell from '../components/SectionShell.jsx';
import { cloudinaryAssets, pickAssets } from '../data/assets.js';
import { timeline } from '../data/content.js';

export default function SpeedrunTimeline({ audio }) {
  return (
    <SectionShell id="speedrun" eyebrow="six month any%" title="Friendship Speedrun Timeline">
      <div className="relative">
        <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-honey via-rose to-arcade md:block" />
        <div className="space-y-5">
          {timeline.map((item, index) => {
            const assets = pickAssets(cloudinaryAssets.speedrun[item.key], 2);
            return (
              <motion.div
                key={item.key}
                className="glass grid gap-4 rounded-[30px] p-5 md:ml-12 md:grid-cols-[.75fr_1.25fr]"
                initial={{ opacity: 0, x: index % 2 ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                onMouseEnter={() => audio.soft()}
              >
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-honey">{item.month}</p>
                  <h3 className="mt-2 font-display text-4xl uppercase leading-none text-cream">{item.title}</h3>
                  <p className="mt-4 font-note text-xl text-dusty">{item.caption}</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {assets.slice(0, 4).map((asset, assetIndex) => (
                    <AssetImage key={assetIndex} asset={asset} ratio="aspect-[4/3]" className="w-full rounded-2xl" index={assetIndex} />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionShell>
  );
}
