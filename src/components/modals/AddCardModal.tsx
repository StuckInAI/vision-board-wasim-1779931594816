import { useState } from 'react';
import { X, Image, Quote, Target, Zap, Shuffle } from 'lucide-react';
import clsx from 'clsx';
import type { VisionCard, CardType, Category } from '@/types';
import { CATEGORY_LABELS, CARD_COLORS, INSPIRATIONAL_QUOTES, SAMPLE_IMAGES } from '@/lib/constants';
import { generateId } from '@/lib/storage';

type AddCardModalProps = {
  boardId: string;
  onAdd: (card: VisionCard) => void;
  onClose: () => void;
};

const CARD_TYPES: { type: CardType; label: string; icon: any }[] = [
  { type: 'image', label: 'Image', icon: Image },
  { type: 'quote', label: 'Quote', icon: Quote },
  { type: 'goal', label: 'Goal', icon: Target },
  { type: 'affirmation', label: 'Affirmation', icon: Zap },
];

const CATEGORIES: Category[] = ['career', 'health', 'relationships', 'travel', 'finance', 'personal', 'creativity', 'mindset'];

export default function AddCardModal({ onAdd, onClose }: AddCardModalProps) {
  const [cardType, setCardType] = useState<CardType>('goal');
  const [category, setCategory] = useState<Category>('personal');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [quote, setQuote] = useState('');
  const [author, setAuthor] = useState('');
  const [selectedColor, setSelectedColor] = useState(CARD_COLORS[0]);
  const [tags, setTags] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (cardType === 'quote') {
      if (!quote.trim()) errs.quote = 'Quote text is required';
    } else {
      if (!title.trim()) errs.title = 'Title is required';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const card: VisionCard = {
      id: generateId(),
      type: cardType,
      category,
      title: title.trim() || quote.trim().slice(0, 60),
      description: description.trim() || undefined,
      imageUrl: imageUrl.trim() || undefined,
      quote: quote.trim() || undefined,
      author: author.trim() || undefined,
      color: selectedColor,
      createdAt: Date.now(),
      pinned: false,
      achieved: false,
      tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
    };
    onAdd(card);
  };

  const randomQuote = () => {
    const q = INSPIRATIONAL_QUOTES[Math.floor(Math.random() * INSPIRATIONAL_QUOTES.length)];
    setQuote(q.quote);
    setAuthor(q.author);
  };

  const randomImage = () => {
    const url = SAMPLE_IMAGES[Math.floor(Math.random() * SAMPLE_IMAGES.length)];
    setImageUrl(url);
  };

  const randomColor = () => {
    const c = CARD_COLORS[Math.floor(Math.random() * CARD_COLORS.length)];
    setSelectedColor(c);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative glass rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto scrollbar-hide shadow-2xl border border-white/15">
        <div className="sticky top-0 glass border-b border-white/10 px-6 py-4 flex items-center justify-between">
          <h2 className="text-white font-bold text-lg">Add Vision Card</h2>
          <button onClick={onClose} className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Card Type */}
          <div>
            <label className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-2 block">Card Type</label>
            <div className="grid grid-cols-4 gap-2">
              {CARD_TYPES.map(({ type, label, icon: Icon }) => (
                <button
                  key={type}
                  onClick={() => setCardType(type)}
                  className={clsx(
                    'flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl border transition-all text-xs font-medium',
                    cardType === type
                      ? 'bg-brand-500/20 border-brand-500/60 text-brand-300'
                      : 'bg-white/05 border-white/10 text-white/50 hover:border-white/25 hover:text-white/80'
                  )}
                >
                  <Icon size={18} />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-2 block">Category</label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={clsx(
                    'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                    category === cat
                      ? 'bg-brand-500 text-white'
                      : 'bg-white/05 text-white/50 hover:bg-white/10 hover:text-white/80'
                  )}
                >
                  {CATEGORY_LABELS[cat]}
                </button>
              ))}
            </div>
          </div>

          {/* Content Fields */}
          {cardType === 'quote' ? (
            <>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-white/60 text-xs uppercase tracking-widest font-semibold">Quote</label>
                  <button
                    onClick={randomQuote}
                    className="flex items-center gap-1 text-xs text-brand-400 hover:text-brand-300 transition-colors"
                  >
                    <Shuffle size={12} /> Random
                  </button>
                </div>
                <textarea
                  value={quote}
                  onChange={(e: any) => setQuote(e.target.value)}
                  placeholder="Enter an inspiring quote..."
                  rows={3}
                  className={clsx(
                    'w-full px-4 py-3 bg-white/05 border rounded-xl text-white/80 placeholder-white/25 text-sm resize-none focus:outline-none transition-all',
                    errors.quote ? 'border-red-500/50' : 'border-white/10 focus:border-brand-500/50'
                  )}
                />
                {errors.quote && <p className="text-red-400 text-xs mt-1">{errors.quote}</p>}
              </div>
              <div>
                <label className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-2 block">Author (optional)</label>
                <input
                  type="text"
                  value={author}
                  onChange={(e: any) => setAuthor(e.target.value)}
                  placeholder="Author name"
                  className="w-full px-4 py-3 bg-white/05 border border-white/10 rounded-xl text-white/80 placeholder-white/25 text-sm focus:outline-none focus:border-brand-500/50 transition-all"
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-2 block">Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e: any) => setTitle(e.target.value)}
                  placeholder={cardType === 'goal' ? 'e.g. Run a marathon' : cardType === 'affirmation' ? 'e.g. I am confident and strong' : 'Card title'}
                  className={clsx(
                    'w-full px-4 py-3 bg-white/05 border rounded-xl text-white/80 placeholder-white/25 text-sm focus:outline-none transition-all',
                    errors.title ? 'border-red-500/50' : 'border-white/10 focus:border-brand-500/50'
                  )}
                />
                {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title}</p>}
              </div>
              <div>
                <label className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-2 block">Description (optional)</label>
                <textarea
                  value={description}
                  onChange={(e: any) => setDescription(e.target.value)}
                  placeholder="Add more detail..."
                  rows={2}
                  className="w-full px-4 py-3 bg-white/05 border border-white/10 rounded-xl text-white/80 placeholder-white/25 text-sm resize-none focus:outline-none focus:border-brand-500/50 transition-all"
                />
              </div>
              {cardType === 'image' && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-white/60 text-xs uppercase tracking-widest font-semibold">Image URL (optional)</label>
                    <button
                      onClick={randomImage}
                      className="flex items-center gap-1 text-xs text-brand-400 hover:text-brand-300 transition-colors"
                    >
                      <Shuffle size={12} /> Random
                    </button>
                  </div>
                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e: any) => setImageUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-4 py-3 bg-white/05 border border-white/10 rounded-xl text-white/80 placeholder-white/25 text-sm focus:outline-none focus:border-brand-500/50 transition-all"
                  />
                  {imageUrl && (
                    <img src={imageUrl} alt="preview" className="mt-2 w-full h-32 object-cover rounded-lg opacity-80" onError={(e: any) => { e.target.style.display = 'none'; }} />
                  )}
                </div>
              )}
            </>
          )}

          {/* Tags */}
          <div>
            <label className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-2 block">Tags (comma-separated)</label>
            <input
              type="text"
              value={tags}
              onChange={(e: any) => setTags(e.target.value)}
              placeholder="dream, 2025, lifestyle"
              className="w-full px-4 py-3 bg-white/05 border border-white/10 rounded-xl text-white/80 placeholder-white/25 text-sm focus:outline-none focus:border-brand-500/50 transition-all"
            />
          </div>

          {/* Color */}
          {cardType !== 'image' && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-white/60 text-xs uppercase tracking-widest font-semibold">Card Color</label>
                <button
                  onClick={randomColor}
                  className="flex items-center gap-1 text-xs text-brand-400 hover:text-brand-300 transition-colors"
                >
                  <Shuffle size={12} /> Random
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {CARD_COLORS.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={clsx(
                      'w-8 h-8 rounded-lg transition-all',
                      selectedColor === color ? 'ring-2 ring-white ring-offset-2 ring-offset-gray-900 scale-110' : 'hover:scale-105'
                    )}
                    style={{ background: color }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Preview */}
          <div>
            <label className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-2 block">Preview</label>
            <div
              className="rounded-xl p-4 min-h-[80px] flex flex-col justify-center"
              style={{ background: cardType !== 'image' ? selectedColor : 'rgba(255,255,255,0.05)' }}
            >
              {cardType === 'quote' ? (
                <>
                  <p className="text-white text-sm italic font-medium">&#8220;{quote || 'Your quote here...'}&#8221;</p>
                  {author && <p className="text-white/60 text-xs mt-1">— {author}</p>}
                </>
              ) : (
                <>
                  <p className="text-white text-sm font-semibold">{title || 'Your title here...'}</p>
                  {description && <p className="text-white/70 text-xs mt-1">{description}</p>}
                </>
              )}
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 glass border-t border-white/10 px-6 py-4 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-sm font-medium text-white/60 hover:text-white hover:bg-white/10 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-brand-500 to-indigo-500 text-white hover:from-brand-400 hover:to-indigo-400 transition-all shadow-lg shadow-brand-500/25"
          >
            Add Card
          </button>
        </div>
      </div>
    </div>
  );
}
