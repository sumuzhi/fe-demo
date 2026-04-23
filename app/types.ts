import {
  MapIcon,
  MusicalNoteIcon,
  ChatBubbleBottomCenterIcon,
} from '@heroicons/react/24/outline';

export type PanelId = 'map' | 'music' | 'chat';

export interface Panel {
  id: PanelId;
  title: string;
  Icon: React.ComponentType<{ className?: string }>;
}

export const ALL_PANELS: Panel[] = [
  { id: 'map', title: 'Map', Icon: MapIcon },
  { id: 'music', title: 'Music', Icon: MusicalNoteIcon },
  { id: 'chat', title: 'Chat', Icon: ChatBubbleBottomCenterIcon },
];
