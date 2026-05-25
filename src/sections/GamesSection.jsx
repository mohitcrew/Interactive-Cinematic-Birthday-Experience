import SectionShell from '../components/SectionShell.jsx';
import CatchPhotoGame from '../games/CatchPhotoGame.jsx';
import DodgeMoodSwings from '../games/DodgeMoodSwings.jsx';
import FeedKukkaaa from '../games/FeedKukkaaa.jsx';

export default function GamesSection({ audio }) {
  return (
    <SectionShell id="games" eyebrow="playable evidence" title="Chaos Mini Games">
      <div className="space-y-6">
        <CatchPhotoGame audio={audio} />
        <div className="grid gap-6 lg:grid-cols-2">
          <DodgeMoodSwings audio={audio} />
          <FeedKukkaaa audio={audio} />
        </div>
      </div>
    </SectionShell>
  );
}
