import { XMarkIcon } from '@heroicons/react/24/outline';
import { type Panel, type PanelId } from '../types';
import MapContent from './panels/MapContent';
import MusicContent from './panels/MusicContent';
import ChatContent from './panels/ChatContent';

const PANEL_CONTENT: Record<PanelId, React.ReactNode> = {
  map: <MapContent />,
  music: <MusicContent />,
  chat: <ChatContent />,
};

interface PanelInnerProps {
  panel: Panel;
  onClose: (id: PanelId) => void;
  dragHandleProps?: Record<string, unknown>;
}

export default function PanelInner({ panel, onClose, dragHandleProps }: PanelInnerProps) {
  const { Icon, title, id } = panel;
  return (
    <>
      <div
        className="bg-[oklch(0.965_0.008_240)] border-b border-[oklch(0.88_0.008_240)] px-3.5 py-3 flex items-center gap-2.5 cursor-grab active:cursor-grabbing select-none rounded-t-xl"
        {...dragHandleProps}
      >
        <Icon className="w-4 h-4 text-[oklch(0.52_0.19_252)] flex-shrink-0" />
        <span className="text-[13px] font-semibold text-[oklch(0.18_0.02_240)] flex-1 tracking-tight">
          {title}
        </span>
        <button
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => onClose(id)}
          className="w-5 h-5 rounded flex items-center justify-center text-[oklch(0.55_0.01_240)] hover:bg-[oklch(0.9_0.01_240)] hover:text-[oklch(0.2_0.015_240)] transition-colors"
        >
          <XMarkIcon className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="flex-1 p-4 overflow-y-auto">{PANEL_CONTENT[id]}</div>
    </>
  );
}
