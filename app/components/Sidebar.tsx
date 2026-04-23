import { type Panel, type PanelId } from '../types';

interface SidebarProps {
  panels: Panel[];
  visible: Set<PanelId>;
  onToggle: (id: PanelId) => void;
}

export default function Sidebar({ panels, visible, onToggle }: SidebarProps) {
  return (
    <aside className="w-14 min-w-14 bg-[oklch(0.15_0.022_240)] flex flex-col items-center py-4 gap-2 z-10">
      {panels.map(({ id, Icon }) => {
        const isVisible = visible.has(id);
        return (
          <button
            key={id}
            onClick={() => onToggle(id)}
            title={id}
            className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 border-none cursor-pointer
              ${
                isVisible
                  ? 'bg-[oklch(0.22_0.03_250)] text-[oklch(0.96_0_0)] hover:bg-[oklch(0.28_0.04_250)]'
                  : 'text-[oklch(0.58_0.02_240)] opacity-40 hover:opacity-60 hover:bg-[oklch(0.22_0.02_240)]'
              }`}
          >
            <Icon className="w-5 h-5" />
          </button>
        );
      })}
    </aside>
  );
}
