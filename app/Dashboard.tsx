'use client';

import { useState, useCallback } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCenter,
} from '@dnd-kit/core';
import {
  SortableContext,
  horizontalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable';
import { ALL_PANELS, type PanelId } from './types';
import Sidebar from './components/Sidebar';
import SortablePanel from './components/SortablePanel';
import PanelInner from './components/PanelInner';

export default function Dashboard() {
  const [order, setOrder] = useState<PanelId[]>(['map', 'music', 'chat']);
  const [visible, setVisible] = useState<Set<PanelId>>(new Set(['map', 'music', 'chat']));
  const [activeId, setActiveId] = useState<PanelId | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } })
  );

  const visiblePanels = order.filter((id) => visible.has(id));
  const orderedPanels = order.map((id) => ALL_PANELS.find((p) => p.id === id)!);

  const handleClose = useCallback((id: PanelId) => {
    setVisible((prev) => { const s = new Set(prev); s.delete(id); return s; });
  }, []);

  const handleToggle = useCallback((id: PanelId) => {
    setVisible((prev) => {
      const s = new Set(prev);
      s.has(id) ? s.delete(id) : s.add(id);
      return s;
    });
  }, []);

  const handleDragStart = (e: DragStartEvent) => setActiveId(e.active.id as PanelId);

  const handleDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    setActiveId(null);
    if (over && active.id !== over.id) {
      setOrder((prev) =>
        arrayMove(prev, prev.indexOf(active.id as PanelId), prev.indexOf(over.id as PanelId))
      );
    }
  };

  const activePanel = activeId ? ALL_PANELS.find((p) => p.id === activeId) : null;

  return (
    <div className="flex h-full w-full">
      <Sidebar panels={orderedPanels} visible={visible} onToggle={handleToggle} />

      <main className="flex-1 min-w-0 p-5 flex flex-col gap-4">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={visiblePanels} strategy={horizontalListSortingStrategy}>
            <div
              className="flex-1 flex gap-3 overflow-x-auto overflow-y-hidden pb-2 min-w-0"
              style={{ scrollbarWidth: 'thin', scrollbarColor: 'oklch(0.88 0.008 240) transparent' }}
            >
              {visiblePanels.map((id) => {
                const panel = ALL_PANELS.find((p) => p.id === id)!;
                return <SortablePanel key={id} panel={panel} onClose={handleClose} />;
              })}
              {visiblePanels.length === 0 && (
                <div className="flex-1 flex items-center justify-center text-[oklch(0.65_0.01_240)] text-sm">
                  Click an icon in the sidebar to open a panel
                </div>
              )}
            </div>
          </SortableContext>

          <DragOverlay dropAnimation={{ duration: 200, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }}>
            {activePanel && (
              <div className="w-[300px] h-[calc(100vh-120px)] bg-white border border-[oklch(0.88_0.008_240)] rounded-xl flex flex-col overflow-hidden shadow-[0_16px_48px_oklch(0.18_0.02_240/0.18)] rotate-[1.5deg] scale-[1.02]">
                <PanelInner panel={activePanel} onClose={() => {}} />
              </div>
            )}
          </DragOverlay>
        </DndContext>
      </main>
    </div>
  );
}
