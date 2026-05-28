import type { Category, CardType } from '@/types';

export const CATEGORY_LABELS: Record<Category, string> = {
  career: 'Career',
  health: 'Health',
  relationships: 'Relationships',
  travel: 'Travel',
  finance: 'Finance',
  personal: 'Personal Growth',
  creativity: 'Creativity',
  mindset: 'Mindset',
};

export const CATEGORY_COLORS: Record<Category, string> = {
  career: '#6366f1',
  health: '#22c55e',
  relationships: '#f43f5e',
  travel: '#f59e0b',
  finance: '#06b6d4',
  personal: '#8b5cf6',
  creativity: '#ec4899',
  mindset: '#14b8a6',
};

export const CATEGORY_BG: Record<Category, string> = {
  career: 'rgba(99,102,241,0.15)',
  health: 'rgba(34,197,94,0.15)',
  relationships: 'rgba(244,63,94,0.15)',
  travel: 'rgba(245,158,11,0.15)',
  finance: 'rgba(6,182,212,0.15)',
  personal: 'rgba(139,92,246,0.15)',
  creativity: 'rgba(236,72,153,0.15)',
  mindset: 'rgba(20,184,166,0.15)',
};

export const CARD_TYPE_LABELS: Record<CardType, string> = {
  image: 'Image',
  quote: 'Quote',
  goal: 'Goal',
  affirmation: 'Affirmation',
};

export const CARD_COLORS: string[] = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
  'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
  'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
  'linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)',
  'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
  'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
  'linear-gradient(135deg, #fddb92 0%, #d1fdff 100%)',
];

export const BOARD_COLORS: string[] = [
  '#6366f1',
  '#d946ef',
  '#f43f5e',
  '#f59e0b',
  '#22c55e',
  '#06b6d4',
  '#8b5cf6',
  '#ec4899',
  '#14b8a6',
];

export const INSPIRATIONAL_QUOTES: Array<{ quote: string; author: string }> = [
  { quote: 'The future belongs to those who believe in the beauty of their dreams.', author: 'Eleanor Roosevelt' },
  { quote: 'It always seems impossible until it is done.', author: 'Nelson Mandela' },
  { quote: 'You are never too old to set another goal or to dream a new dream.', author: 'C.S. Lewis' },
  { quote: 'The only way to do great work is to love what you do.', author: 'Steve Jobs' },
  { quote: 'Believe you can and you are halfway there.', author: 'Theodore Roosevelt' },
  { quote: 'Dream big and dare to fail.', author: 'Norman Vaughan' },
  { quote: 'Everything you can imagine is real.', author: 'Pablo Picasso' },
  { quote: 'The secret of getting ahead is getting started.', author: 'Mark Twain' },
  { quote: 'Don\'t watch the clock; do what it does. Keep going.', author: 'Sam Levenson' },
  { quote: 'What you get by achieving your goals is not as important as what you become.', author: 'Thoreau' },
];

export const SAMPLE_IMAGES: string[] = [
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=80',
  'https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=600&q=80',
  'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600&q=80',
  'https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?w=600&q=80',
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80',
  'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80',
  'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80',
  'https://images.unsplash.com/photo-1432821596592-e2c18b78144f?w=600&q=80',
  'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80',
];
