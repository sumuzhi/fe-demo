import { MapIcon } from '@heroicons/react/24/outline';

export default function MapContent() {
  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-lg overflow-hidden bg-[oklch(0.93_0.02_160)] h-40 flex items-center justify-center">
        <MapIcon className="w-12 h-12 text-[oklch(0.45_0.12_160)] opacity-40" />
      </div>
      <div className="flex flex-col gap-2">
        {['San Francisco, CA', 'New York, NY', 'Austin, TX'].map((loc) => (
          <div
            key={loc}
            className="flex items-center gap-2 p-2 rounded-md hover:bg-[oklch(0.96_0.005_240)] cursor-pointer transition-colors"
          >
            <div className="w-2 h-2 rounded-full bg-[oklch(0.52_0.19_252)]" />
            <span className="text-sm text-[oklch(0.3_0.015_240)]">{loc}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
