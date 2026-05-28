import { Search, SlidersHorizontal } from 'lucide-react';
import clsx from 'clsx';
import type { FilterCategory, FilterType, SortOption } from '@/types';
import { CATEGORY_LABELS } from '@/lib/constants';

type BoardFiltersProps = {
  search: string;
  onSearch: (v: string) => void;
  filterCategory: FilterCategory;
  onFilterCategory: (v: FilterCategory) => void;
  filterType: FilterType;
  onFilterType: (v: FilterType) => void;
  sortBy: SortOption;
  onSortBy: (v: SortOption) => void;
  totalCards: number;
  filteredCount: number;
};

export default function BoardFilters({
  search,
  onSearch,
  filterCategory,
  onFilterCategory,
  filterType,
  onFilterType,
  sortBy,
  onSortBy,
  totalCards,
  filteredCount,
}: BoardFiltersProps) {
  const categories: FilterCategory[] = ['all', 'career', 'health', 'relationships', 'travel', 'finance', 'personal', 'creativity', 'mindset'];
  const types: FilterType[] = ['all', 'image', 'quote', 'goal', 'affirmation'];
  const sorts: { value: SortOption; label: string }[] = [
    { value: 'newest', label: 'Newest' },
    { value: 'oldest', label: 'Oldest' },
    { value: 'pinned', label: 'Pinned' },
    { value: 'achieved', label: 'Achieved' },
  ];

  return (
    <div className="mb-6 space-y-3">
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="text"
            placeholder="Search cards..."
            value={search}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => onSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white/05 border border-white/10 rounded-xl text-white/80 placeholder-white/30 text-sm focus:outline-none focus:border-brand-500/50 focus:bg-white/08 transition-all"
          />
        </div>

        <div className="flex items-center gap-2">
          <SlidersHorizontal size={14} className="text-white/30" />
          <select
            value={sortBy}
            onChange={(e: any) => onSortBy(e.target.value as SortOption)}
            className="bg-white/05 border border-white/10 rounded-xl text-white/70 text-sm px-3 py-2 focus:outline-none focus:border-brand-500/50 cursor-pointer"
          >
            {sorts.map((s) => (
              <option key={s.value} value={s.value} className="bg-gray-900">
                {s.label}
              </option>
            ))}
          </select>
        </div>

        {totalCards > 0 && (
          <span className="text-white/30 text-xs">
            {filteredCount} / {totalCards}
          </span>
        )}
      </div>

      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onFilterCategory(cat)}
            className={clsx(
              'px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all',
              filterCategory === cat
                ? 'bg-brand-500 text-white'
                : 'bg-white/05 text-white/50 hover:bg-white/10 hover:text-white/80'
            )}
          >
            {cat === 'all' ? 'All Categories' : CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      <div className="flex gap-2 overflow-x-auto scrollbar-hide">
        {types.map((type) => (
          <button
            key={type}
            onClick={() => onFilterType(type)}
            className={clsx(
              'px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all',
              filterType === type
                ? 'bg-indigo-500 text-white'
                : 'bg-white/05 text-white/50 hover:bg-white/10 hover:text-white/80'
            )}
          >
            {type === 'all' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
}
