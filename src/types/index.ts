export type Category =
  | 'career'
  | 'health'
  | 'relationships'
  | 'travel'
  | 'finance'
  | 'personal'
  | 'creativity'
  | 'mindset';

export type CardType = 'image' | 'quote' | 'goal' | 'affirmation';

export interface VisionCard {
  id: string;
  type: CardType;
  category: Category;
  title: string;
  description?: string;
  imageUrl?: string;
  quote?: string;
  author?: string;
  color: string;
  createdAt: number;
  pinned: boolean;
  achieved: boolean;
  tags: string[];
}

export interface Board {
  id: string;
  name: string;
  description?: string;
  cards: VisionCard[];
  createdAt: number;
  updatedAt: number;
  coverColor: string;
}

export type FilterCategory = Category | 'all';
export type FilterType = CardType | 'all';
export type SortOption = 'newest' | 'oldest' | 'pinned' | 'achieved';
