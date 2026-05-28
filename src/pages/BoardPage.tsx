import { useState } from 'react';
import { useBoards } from '@/hooks/useBoards';
import Header from '@/components/layout/Header';
import Sidebar from '@/components/layout/Sidebar';
import BoardCanvas from '@/components/board/BoardCanvas';
import AddCardModal from '@/components/modals/AddCardModal';
import CreateBoardModal from '@/components/modals/CreateBoardModal';
import EditBoardModal from '@/components/modals/EditBoardModal';

export default function BoardPage() {
  const {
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
  } = useBoards();

  const [showAddCard, setShowAddCard] = useState(false);
  const [showCreateBoard, setShowCreateBoard] = useState(false);
  const [showEditBoard, setShowEditBoard] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="board-bg min-h-screen flex flex-col">
      <Header
        activeBoard={activeBoard}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((v) => !v)}
        onAddCard={() => setShowAddCard(true)}
        onEditBoard={() => setShowEditBoard(true)}
      />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          boards={boards}
          activeBoardId={activeBoardId}
          open={sidebarOpen}
          onSelectBoard={setActiveBoardId}
          onCreateBoard={() => setShowCreateBoard(true)}
          onDeleteBoard={deleteBoard}
        />
        <main className="flex-1 overflow-y-auto">
          <BoardCanvas
            board={activeBoard}
            onAddCard={() => setShowAddCard(true)}
            onUpdateCard={(cardId, changes) =>
              activeBoard && updateCard(activeBoard.id, cardId, changes)
            }
            onDeleteCard={(cardId) =>
              activeBoard && deleteCard(activeBoard.id, cardId)
            }
            onTogglePin={(cardId) =>
              activeBoard && togglePin(activeBoard.id, cardId)
            }
            onToggleAchieved={(cardId) =>
              activeBoard && toggleAchieved(activeBoard.id, cardId)
            }
          />
        </main>
      </div>

      {showAddCard && activeBoard && (
        <AddCardModal
          boardId={activeBoard.id}
          onAdd={(card) => {
            addCard(activeBoard.id, card);
            setShowAddCard(false);
          }}
          onClose={() => setShowAddCard(false)}
        />
      )}

      {showCreateBoard && (
        <CreateBoardModal
          onCreate={(name, description, color) => {
            createBoard(name, description, color);
            setShowCreateBoard(false);
          }}
          onClose={() => setShowCreateBoard(false)}
        />
      )}

      {showEditBoard && activeBoard && (
        <EditBoardModal
          board={activeBoard}
          onSave={(changes) => {
            updateBoard(activeBoard.id, changes);
            setShowEditBoard(false);
          }}
          onClose={() => setShowEditBoard(false)}
        />
      )}
    </div>
  );
}
