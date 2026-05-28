import { useState } from 'react';
import { Pin, CheckCircle2, Trash2, MoreHorizontal, Quote, Target, Zap, Image } from 'lucide-react';
import clsx from 'clsx';
import type { VisionCard } from '@/types';
import { CATEGORY_COLORS, CATEGORY_LABELS } from '@/lib/constants';

type VisionCardItemProps = {
  card: VisionCard;
  onUpdate: (changes: Partial<VisionCard>) => void;
  onDelete: () => void;
  onTogglePin: () => void;
  onToggleAchieved: () => void;
};

const TYPE_ICONS: Record<string, any> = {
  image: Image,
  quote: Quote,
  goal: Target,
  affirmation: Zap,
};

export default function VisionCardItem({ card, onDelete, onTogglePin, onToggleAchieved }: VisionCardItemProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const TypeIcon = TYPE_ICONS[card.type] || Zap;
  const categoryColor = CATEGORY_COLORS[card.category];

  return (
    <div
      className={clsx(
        'vision-card relative rounded-2xl overflow-hidden cursor-default group',
        card.achieved && 'opacity-80'
      )}
    >
      {/* Card background / image */}
      {card.type === 'image' && card.imageUrl ? (
        <div className="relative">
          <img
            src={card.imageUrl}
            alt={card.title}
            className="w-full h-48 object-cover"
            onError={(e: any) => {
              e.target.style.display = 'none';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <p className="text-white font-semibold text-sm leading-tight">{card.title}</p>
            {card.description && (
              <p className="text-white/70 text-xs mt-1 line-clamp-2">{card.description}</p>
            )}
          </div>
        </div>
      ) : (
        <div
          className="p-5 min-h-[180px] flex flex-col justify-between"
          style={{ background: card.color }}
        >
          <div>
            <div className="flex items-start justify-between mb-3">
              <div
                className="category-pill"
                style={{ backgroundColor: `${categoryColor}30`, color: categoryColor }}
              >
                {CATEGORY_LABELS[card.category]}
              </div>
              <TypeIcon size={16} className="text-white/60 shrink-0" />
            </div>

            {card.type === 'quote' ? (
              <div>
                <p className="text-white font-medium text-sm leading-relaxed italic">&#8220;{card.quote}&#8221;</p>
                {card.author && (
                  <p className="text-white/60 text-xs mt-2">— {card.author}</p>
                )}
              </div>
            ) : (
              <div>
                <p className="text-white font-semibold text-sm leading-snug">{card.title}</p>
                {card.description && (
                  <p className="text-white/70 text-xs mt-2 leading-relaxed line-clamp-3">{card.description}</p>
                )}
              </div>
            )}
          </div>

          {card.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-3">
              {card.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="text-white/50 text-xs bg-black/20 rounded px-1.5 py-0.5">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Image card bottom info */}
      {card.type === 'image' && card.imageUrl && (
        <div className="px-4 py-3 bg-white/05 border-t border-white/10">
          <div
            className="category-pill"
            style={{ backgroundColor: `${categoryColor}30`, color: categoryColor }}
          >
            {CATEGORY_LABELS[card.category]}
          </div>
        </div>
      )}

      {/* Image card — no imageUrl fallback */}
      {card.type === 'image' && !card.imageUrl && (
        <div
          className="p-5 min-h-[180px] flex flex-col justify-between"
          style={{ background: card.color }}
        >
          <div className="flex items-start justify-between mb-3">
            <div
              className="category-pill"
              style={{ backgroundColor: `${categoryColor}30`, color: categoryColor }}
            >
              {CATEGORY_LABELS[card.category]}
            </div>
            <Image size={16} className="text-white/60" />
          </div>
          <p className="text-white font-semibold text-sm">{card.title}</p>
          {card.description && (
            <p className="text-white/70 text-xs mt-2">{card.description}</p>
          )}
        </div>
      )}

      {/* Achieved overlay */}
      {card.achieved && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="bg-green-500/20 border border-green-500/40 rounded-full p-3">
            <CheckCircle2 size={32} className="text-green-400" />
          </div>
        </div>
      )}

      {/* Actions overlay */}
      <div className="absolute top-2 right-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={onTogglePin}
          className={clsx(
            'p-1.5 rounded-lg backdrop-blur-sm transition-all',
            card.pinned
              ? 'bg-yellow-500/80 text-white'
              : 'bg-black/40 text-white/60 hover:text-white hover:bg-black/60'
          )}
          title="Pin card"
        >
          <Pin size={13} />
        </button>
        <button
          onClick={onToggleAchieved}
          className={clsx(
            'p-1.5 rounded-lg backdrop-blur-sm transition-all',
            card.achieved
              ? 'bg-green-500/80 text-white'
              : 'bg-black/40 text-white/60 hover:text-white hover:bg-black/60'
          )}
          title="Mark achieved"
        >
          <CheckCircle2 size={13} />
        </button>
        <div className="relative">
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="p-1.5 rounded-lg backdrop-blur-sm bg-black/40 text-white/60 hover:text-white hover:bg-black/60 transition-all"
          >
            <MoreHorizontal size={13} />
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-8 bg-gray-900 border border-white/15 rounded-xl shadow-xl z-50 overflow-hidden min-w-[110px]">
              <button
                onClick={() => { onDelete(); setMenuOpen(false); }}
                className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
              >
                <Trash2 size={13} />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Pin indicator */}
      {card.pinned && (
        <div className="absolute top-2 left-2">
          <div className="bg-yellow-500/80 rounded-full p-1">
            <Pin size={11} className="text-white" />
          </div>
        </div>
      )}
    </div>
  );
}
