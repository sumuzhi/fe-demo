import { MusicalNoteIcon } from '@heroicons/react/24/outline';

const TRACKS = [
  { title: 'Midnight City', artist: 'M83' },
  { title: 'Breathe', artist: 'Télépopmusik' },
  { title: 'Intro', artist: 'The xx' },
];

export default function MusicContent() {
  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-lg bg-[oklch(0.93_0.03_300)] h-32 flex items-center justify-center">
        <MusicalNoteIcon className="w-10 h-10 text-[oklch(0.45_0.15_300)] opacity-50" />
      </div>
      <div className="flex flex-col gap-1">
        {TRACKS.map((track) => (
          <div
            key={track.title}
            className="flex items-center gap-3 p-2 rounded-md hover:bg-[oklch(0.96_0.005_240)] cursor-pointer transition-colors"
          >
            <div className="w-8 h-8 rounded bg-[oklch(0.88_0.02_300)] flex-shrink-0" />
            <div>
              <div className="text-sm font-medium text-[oklch(0.2_0.015_240)]">{track.title}</div>
              <div className="text-xs text-[oklch(0.55_0.01_240)]">{track.artist}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
