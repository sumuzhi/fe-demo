'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { type Panel, type PanelId } from '../types';
import PanelInner from './PanelInner';

interface SortablePanelProps {
  panel: Panel;
  onClose: (id: PanelId) => void;
}

export default function SortablePanel({ panel, onClose }: SortablePanelProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: panel.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.35 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="min-w-[300px] w-[300px] h-full bg-white border border-[oklch(0.88_0.008_240)] rounded-xl flex flex-col overflow-hidden flex-shrink-0 hover:shadow-[0_4px_20px_oklch(0.18_0.02_240/0.08)] transition-shadow"
    >
      <PanelInner
        panel={panel}
        onClose={onClose}
        dragHandleProps={{ ...attributes, ...listeners }}
      />
    </div>
  );
}
