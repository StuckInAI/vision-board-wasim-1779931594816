import { useState, useEffect, useCallback } from 'react';
import { getBoards, saveBoards, generateId } from '@/lib/storage';
import { BOARD_COLORS } from '@/lib/constants';
import type { Board, VisionCard } from '@/types';

export function useBoards() {
  const [boards, setBoards] = useState<Board[]>([]);
  const [activeBoardId, setActiveBoardId] = useState<string | null>(null);

  useEffect(() => {
    const stored = getBoards();
    if (stored.length > 0) {
      setBoards(stored);
      setActiveBoardId(stored[0].id);
    } else {
      const defaultBoard: Board = {
        id: generateId(),
        name: 'My Vision Board',
        description: 'My dreams and goals for the future',
        cards: [],
        createdAt: Date.now(),
        updatedAt: Date.now(),
        coverColor: BOARD_COLORS[0],
      };
      setBoards([defaultBoard]);
      setActiveBoardId(defaultBoard.id);
      saveBoards([defaultBoard]);
    }
  }, []);

  const persist = useCallback((updated: Board[]) => {
    setBoards(updated);
    saveBoards(updated);
  }, []);

  const activeBoard = boards.find((b) => b.id === activeBoardId) || null;

  const createBoard = useCallback((name: string, description: string, coverColor: string) => {
    const newBoard: Board = {
      id: generateId(),
      name,
      description,
      cards: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
      coverColor,
    };
    const updated = [...boards, newBoard];
    persist(updated);
    setActiveBoardId(newBoard.id);
    return newBoard;
  }, [boards, persist]);

  const deleteBoard = useCallback((boardId: string) => {
    const updated = boards.filter((b) => b.id !== boardId);
    persist(updated);
    if (activeBoardId === boardId) {
      setActiveBoardId(updated.length > 0 ? updated[0].id : null);
    }
  }, [boards, persist, activeBoardId]);

  const updateBoard = useCallback((boardId: string, changes: Partial<Pick<Board, 'name' | 'description' | 'coverColor'>>) => {
    const updated = boards.map((b) =>
      b.id === boardId ? { ...b, ...changes, updatedAt: Date.now() } : b
    );
    persist(updated);
  }, [boards, persist]);

  const addCard = useCallback((boardId: string, card: VisionCard) => {
    const updated = boards.map((b) =>
      b.id === boardId
        ? { ...b, cards: [card, ...b.cards], updatedAt: Date.now() }
        : b
    );
    persist(updated);
  }, [boards, persist]);

  const updateCard = useCallback((boardId: string, cardId: string, changes: Partial<VisionCard>) => {
    const updated = boards.map((b) =>
      b.id === boardId
        ? {
            ...b,
            cards: b.cards.map((c) => (c.id === cardId ? { ...c, ...changes } : c)),
            updatedAt: Date.now(),
          }
        : b
    );
    persist(updated);
  }, [boards, persist]);

  const deleteCard = useCallback((boardId: string, cardId: string) => {
    const updated = boards.map((b) =>
      b.id === boardId
        ? { ...b, cards: b.cards.filter((c) => c.id !== cardId), updatedAt: Date.now() }
        : b
    );
    persist(updated);
  }, [boards, persist]);

  const togglePin = useCallback((boardId: string, cardId: string) => {
    const board = boards.find((b) => b.id === boardId);
    if (!board) return;
    const card = board.cards.find((c) => c.id === cardId);
    if (!card) return;
    updateCard(boardId, cardId, { pinned: !card.pinned });
  }, [boards, updateCard]);

  const toggleAchieved = useCallback((boardId: string, cardId: string) => {
    const board = boards.find((b) => b.id === boardId);
    if (!board) return;
    const card = board.cards.find((c) => c.id === cardId);
    if (!card) return;
    updateCard(boardId, cardId, { achieved: !card.achieved });
  }, [boards, updateCard]);

  return {
    boards,
    activeBoard,
    activeBoardId,
    setActiveBoardId,
    createBoard,
    deleteBoard,
    updateBoard,
    addCard,
    updateCard,
    deleteCard,
    togglePin,
    toggleAchieved,
  };
}
