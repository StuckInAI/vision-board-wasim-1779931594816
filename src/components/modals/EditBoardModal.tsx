import { useState } from 'react';
import { X } from 'lucide-react';
import clsx from 'clsx';
import type { Board } from '@/types';
import { BOARD_COLORS } from '@/lib/constants';

type EditBoardModalProps = {
  board: Board;
  onSave: (changes: Partial<Pick<Board, 'name' | 'description' | 'coverColor'>>) => void;
  onClose: () => void;
};

export default function EditBoardModal({ board, onSave, onClose }: EditBoardModalProps) {
  const [name, setName] = useState(board.name);
  const [description, setDescription] = useState(board.description || '');
  const [color, setColor] = useState(board.coverColor);
  const [error, setError] = useState('');

  const handleSave = () => {
    if (!name.trim()) {
      setError('Board name is required');
      return;
    }
    onSave({ name: name.trim(), description: description.trim(), coverColor: color });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative glass rounded-2xl w-full max-w-md shadow-2xl border border-white/15">
        <div className="border-b border-white/10 px-6 py-4 flex items-center justify-between">
          <h2 className="text-white font-bold text-lg">Edit Board</h2>
          <button onClick={onClose} className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <label className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-2 block">Board Name</label>
            <input
              type="text"
              value={name}
              onChange={(e: any) => { setName(e.target.value); setError(''); }}
              className={clsx(
                'w-full px-4 py-3 bg-white/05 border rounded-xl text-white/80 placeholder-white/25 text-sm focus:outline-none transition-all',
                error ? 'border-red-500/50' : 'border-white/10 focus:border-brand-500/50'
              )}
            />
            {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
          </div>

          <div>
            <label className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-2 block">Description</label>
            <textarea
              value={description}
              onChange={(e: any) => setDescription(e.target.value)}
              rows={2}
              className="w-full px-4 py-3 bg-white/05 border border-white/10 rounded-xl text-white/80 placeholder-white/25 text-sm resize-none focus:outline-none focus:border-brand-500/50 transition-all"
            />
          </div>

          <div>
            <label className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-2 block">Color</label>
            <div className="flex gap-2 flex-wrap">
              {BOARD_COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={clsx(
                    'w-8 h-8 rounded-full transition-all',
                    color === c ? 'ring-2 ring-white ring-offset-2 ring-offset-gray-900 scale-110' : 'hover:scale-105'
                  )}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 px-6 py-4 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-sm font-medium text-white/60 hover:text-white hover:bg-white/10 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-brand-500 to-indigo-500 text-white hover:from-brand-400 hover:to-indigo-400 transition-all shadow-lg shadow-brand-500/25"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
