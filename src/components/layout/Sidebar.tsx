import { Trash2, Plus, LayoutGrid } from 'lucide-react';
import clsx from 'clsx';
import type { Board } from '@/types';

type SidebarProps = {
  boards: Board[];
  activeBoardId: string | null;
  open: boolean;
  onSelectBoard: (id: string) => void;
  onCreateBoard: () => void;
  onDeleteBoard: (id: string) => void;
};

export default function Sidebar({ boards, activeBoardId, open, onSelectBoard, onCreateBoard, onDeleteBoard }: SidebarProps) {
  if (!open) return null;

  return (
    <aside className="w-64 glass border-r border-white/10 flex flex-col shrink-0">
      <div className="p-4 border-b border-white/10">
        <p className="text-white/40 text-xs uppercase tracking-widest font-semibold">My Boards</p>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-1 scrollbar-hide">
        {boards.map((board) => (
          <div
            key={board.id}
            className={clsx(
              'group flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all',
              activeBoardId === board.id
                ? 'bg-white/10 border border-white/15'
                : 'hover:bg-white/05 border border-transparent'
            )}
            onClick={() => onSelectBoard(board.id)}
          >
            <div
              className="w-4 h-4 rounded-full shrink-0"
              style={{ backgroundColor: board.coverColor }}
            />
            <div className="flex-1 min-w-0">
              <p className="text-white/90 text-sm font-medium truncate">{board.name}</p>
              <p className="text-white/40 text-xs">{board.cards.length} cards</p>
            </div>
            {boards.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteBoard(board.id);
                }}
                className="opacity-0 group-hover:opacity-100 p-1 rounded text-white/40 hover:text-red-400 transition-all"
              >
                <Trash2 size={13} />
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="p-3 border-t border-white/10">
        <button
          onClick={onCreateBoard}
          className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-white/60 hover:text-white hover:bg-white/08 transition-all text-sm font-medium border border-dashed border-white/20 hover:border-brand-500/50"
        >
          <Plus size={15} />
          New Board
        </button>
      </div>

      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-2 text-white/30 text-xs">
          <LayoutGrid size={12} />
          <span>Vision Board App</span>
        </div>
      </div>
    </aside>
  );
}
