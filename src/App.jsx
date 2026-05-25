import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import LoadingScreen from './components/LoadingScreen.jsx';
import Navbar from './components/Navbar.jsx';
import { useAudioManager } from './hooks/useAudioManager.js';
import { useEffect } from 'react';
import { cloudinaryAssets } from './data/assets.js';
import EmotionalTransition from './sections/EmotionalTransition.jsx';
import FinalEnding from './sections/FinalEnding.jsx';
import GamesSection from './sections/GamesSection.jsx';
import Intro from './sections/Intro.jsx';
import MemoryUnlocks from './sections/MemoryUnlocks.jsx';
import MoodGallery from './sections/MoodGallery.jsx';
import ProfileReport from './sections/ProfileReport.jsx';
import RoastLab from './sections/RoastLab.jsx';
import SpeedrunTimeline from './sections/SpeedrunTimeline.jsx';

export default function App() {
  const [entered, setEntered] = useState(false);
  const audio = useAudioManager();

  useEffect(() => {
    // preload samples and prepare background loop (will only play after user enables audio)
    try {
      // preload audio samples only; actual playback will start on user gesture (LoadingScreen Enter)
      audio.loadSamples(cloudinaryAssets.audio || {});
    } catch (e) {
      // noop
    }
  }, []);

  const replay = () => {
    audio.setEmotionalMode(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen overflow-hidden text-cream">
      <AnimatePresence>{!entered && <LoadingScreen audio={audio} onEnter={() => setEntered(true)} />}</AnimatePresence>
      <Navbar audio={audio} visible={entered} />
      <motion.main
        initial={false}
        animate={{ filter: entered ? 'blur(0px)' : 'blur(8px)' }}
        transition={{ duration: 0.7 }}
      >
        <Intro audio={audio} />
        <ProfileReport audio={audio} />
        <RoastLab audio={audio} />
        <GamesSection audio={audio} />
        <SpeedrunTimeline audio={audio} />
        <MemoryUnlocks audio={audio} />
        <MoodGallery audio={audio} />
        <EmotionalTransition audio={audio} />
        <FinalEnding audio={audio} onReplay={replay} />
      </motion.main>
    </div>
  );
}

