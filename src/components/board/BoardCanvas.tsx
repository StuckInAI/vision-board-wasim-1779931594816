import { useState, useMemo } from 'react';
import { Image, Sparkles } from 'lucide-react';
import clsx from 'clsx';
import type { Board, VisionCard, FilterCategory, FilterType, SortOption } from '@/types';
import BoardFilters from '@/components/board/BoardFilters';
import VisionCardItem from '@/components/board/VisionCardItem';

type BoardCanvasProps = {
  board: Board | null;
  onAddCard: () => void;
  onUpdateCard: (cardId: string, changes: Partial<VisionCard>) => void;
  onDeleteCard: (cardId: string) => void;
  onTogglePin: (cardId: string) => void;
  onToggleAchieved: (cardId: string) => void;
};

export default function BoardCanvas({
  board,
  onAddCard,
  onUpdateCard,
  onDeleteCard,
  onTogglePin,
  onToggleAchieved,
}: BoardCanvasProps) {
  const [filterCategory, setFilterCategory] = useState<FilterCategory>('all');
  const [filterType, setFilterType] = useState<FilterType>('all');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [search, setSearch] = useState('');

  const filteredCards = useMemo(() => {
    if (!board) return [];
    let cards = [...board.cards];

    if (search.trim()) {
      const q = search.toLowerCase();
      cards = cards.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.description?.toLowerCase().includes(q) ||
          c.quote?.toLowerCase().includes(q) ||
          c.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (filterCategory !== 'all') {
      cards = cards.filter((c) => c.category === filterCategory);
    }

    if (filterType !== 'all') {
      cards = cards.filter((c) => c.type === filterType);
    }

    switch (sortBy) {
      case 'oldest':
        cards.sort((a, b) => a.createdAt - b.createdAt);
        break;
      case 'pinned':
        cards.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
        break;
      case 'achieved':
        cards.sort((a, b) => (b.achieved ? 1 : 0) - (a.achieved ? 1 : 0));
        break;
      default:
        cards.sort((a, b) => b.createdAt - a.createdAt);
    }

    return cards;
  }, [board, filterCategory, filterType, sortBy, search]);

  if (!board) {
    return (
      <div className="flex items-center justify-center h-full min-h-[60vh]">
        <div className="text-center">
          <Sparkles size={48} className="text-brand-500/40 mx-auto mb-4" />
          <p className="text-white/40 text-lg">No board selected</p>
          <p className="text-white/20 text-sm mt-1">Create a board to get started</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <BoardFilters
        search={search}
        onSearch={setSearch}
        filterCategory={filterCategory}
        onFilterCategory={setFilterCategory}
        filterType={filterType}
        onFilterType={setFilterType}
        sortBy={sortBy}
        onSortBy={setSortBy}
        totalCards={board.cards.length}
        filteredCount={filteredCards.length}
      />

      {filteredCards.length === 0 ? (
        <div
          className={clsx(
            'flex flex-col items-center justify-center min-h-[50vh] rounded-2xl border-2 border-dashed border-white/10 cursor-pointer transition-all',
            'hover:border-brand-500/40 hover:bg-white/02'
          )}
          onClick={onAddCard}
        >
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-500/20 to-indigo-500/20 flex items-center justify-center mb-4">
            <Image size={36} className="text-brand-400/60" />
          </div>
          <p className="text-white/40 text-lg font-medium">
            {board.cards.length === 0 ? 'Start building your vision' : 'No cards match your filters'}
          </p>
          <p className="text-white/25 text-sm mt-1">
            {board.cards.length === 0 ? 'Click to add your first card' : 'Try adjusting the filters'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-2">
          {filteredCards.map((card) => (
            <VisionCardItem
              key={card.id}
              card={card}
              onUpdate={(changes) => onUpdateCard(card.id, changes)}
              onDelete={() => onDeleteCard(card.id)}
              onTogglePin={() => onTogglePin(card.id)}
              onToggleAchieved={() => onToggleAchieved(card.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
