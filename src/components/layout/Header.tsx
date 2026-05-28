import { Menu, X, Plus, Sparkles, Edit2, Star } from 'lucide-react';
import clsx from 'clsx';
import type { Board } from '@/types';

type HeaderProps = {
  activeBoard: Board | null;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  onAddCard: () => void;
  onEditBoard: () => void;
};

export default function Header({ activeBoard, sidebarOpen, onToggleSidebar, onAddCard, onEditBoard }: HeaderProps) {
  return (
    <header className="glass border-b border-white/10 px-4 py-3 flex items-center gap-4 sticky top-0 z-40">
      <button
        onClick={onToggleSidebar}
        className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
      >
        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-indigo-500 flex items-center justify-center">
          <Sparkles size={16} className="text-white" />
        </div>
        <span className="font-bold text-white text-lg tracking-tight">VisionBoard</span>
      </div>

      {activeBoard && (
        <div className="flex items-center gap-2 ml-4">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: activeBoard.coverColor }}
          />
          <span className="text-white/80 font-medium text-sm">{activeBoard.name}</span>
          <button
            onClick={onEditBoard}
            className="p-1 rounded text-white/40 hover:text-white/80 transition-colors"
          >
            <Edit2 size={14} />
          </button>
        </div>
      )}

      <div className="ml-auto flex items-center gap-3">
        {activeBoard && (
          <div className="hidden sm:flex items-center gap-3 text-white/40 text-xs">
            <span className="flex items-center gap-1">
              <Star size={12} className="text-gold" />
              {activeBoard.cards.filter((c) => c.pinned).length} pinned
            </span>
            <span>·</span>
            <span>{activeBoard.cards.filter((c) => c.achieved).length} achieved</span>
            <span>·</span>
            <span>{activeBoard.cards.length} total</span>
          </div>
        )}
        <button
          onClick={onAddCard}
          className={clsx(
            'flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm transition-all',
            'bg-gradient-to-r from-brand-500 to-indigo-500 text-white',
            'hover:from-brand-400 hover:to-indigo-400 hover:shadow-lg hover:shadow-brand-500/30',
            activeBoard ? '' : 'opacity-50 cursor-not-allowed'
          )}
          disabled={!activeBoard}
        >
          <Plus size={16} />
          Add Card
        </button>
      </div>
    </header>
  );
}
