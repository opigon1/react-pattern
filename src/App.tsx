import { useState, useEffect } from "react";
import { Card as ICard, Column as IColumn } from "./types";
import { Card } from "./components/Card";
import { Column } from "./components/Column";
import { DragHandle } from "./components/DrugHandle";
import { Header } from "./components/Header";
import { sortByOrder } from "./utils";
import {
  useCards,
  useColumns,
  useDragCard,
  useDragColumn,
  useFilterCards,
} from "./hooks";

function App() {
  const { cards, setCards, createCard, updateCard, deleteCard } = useCards();
  const { columns, setColumns, createColumn, updateColumn, deleteColumn } =
    useColumns(cards, setCards);
  const { searchQuery, setSearchQuery, filteredCards, getColumnCards } =
    useFilterCards(cards);
  const {
    dragOverColumnId,
    handleColumnDragEnd,
    handleColumnDragOver,
    handleColumnDragStart,
    handleColumnDrop,
  } = useDragColumn(columns, setColumns);
  const {
    draggedCard,
    dragOverCardId,
    handleCardDragEnd,
    handleCardDragOver,
    handleCardDragStart,
    handleCardDrop,
  } = useDragCard(cards, setCards, updateCard);

  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [editingColumn, setEditingColumn] = useState<IColumn | null>(null);
  const [editingCard, setEditingCard] = useState<ICard | null>(null);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);
  const [showUnassigned, setShowUnassigned] = useState(() => {
    const saved = localStorage.getItem("showUnassigned");
    return saved ? JSON.parse(saved) : false;
  });
  const [columnTitle, setColumnTitle] = useState("");
  const [cardTitle, setCardTitle] = useState("");
  const [cardDescription, setCardDescription] = useState("");
  const [cardColumnId, setCardColumnId] = useState<string>("");

  useEffect(() => {
    localStorage.setItem("showUnassigned", JSON.stringify(showUnassigned));
  }, [showUnassigned]);

  useEffect(() => {
    if (editingColumn) {
      setColumnTitle(editingColumn.title);
    } else {
      setColumnTitle("");
    }
  }, [editingColumn]);

  useEffect(() => {
    if (editingCard) {
      setCardTitle(editingCard.title);
      setCardDescription(editingCard.description);
      setCardColumnId(editingCard.columnId ?? "");
    } else {
      setCardTitle("");
      setCardDescription("");
      setCardColumnId(activeColumnId || "");
    }
  }, [editingCard, activeColumnId]);

  const sortedColumns = sortByOrder(columns);

  const handleDragEnd = () => {
    handleColumnDragEnd();
    handleCardDragEnd();
  };

  function somefn(a: number, b: number, c: number) {
      return a * b * c
  }

  somefn(10, 20, 30)

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        <Header
          searchQuery={searchQuery}
          showUnassigned={showUnassigned}
          setIsColumnModalOpen={setIsColumnModalOpen}
          setSearchQuery={setSearchQuery}
          setShowUnassigned={setShowUnassigned}
        />

        <div className="flex gap-4 overflow-x-auto">
          {sortedColumns.map((column) => (
            <Column
              column={column}
              dragOverColumnId={dragOverColumnId}
              handleCardDragOver={handleCardDragOver}
              handleCardDrop={handleCardDrop}
              handleColumnDragOver={handleColumnDragOver}
              handleColumnDragStart={handleColumnDragStart}
              handleColumnDrop={handleColumnDrop}
              handleDragEnd={handleDragEnd}
              draggedCard={draggedCard}
              footer={
                <button
                  onClick={() => {
                    setActiveColumnId(column.id);
                    setIsCardModalOpen(true);
                  }}
                  className="w-full text-left text-gray-600 hover:text-gray-800 text-sm mt-2"
                >
                  + Add Card
                </button>
              }
              columnActions={
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditingColumn(column);
                      setIsColumnModalOpen(true);
                    }}
                    className="text-gray-600 hover:text-gray-800"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteColumn(column.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    Delete
                  </button>
                </div>
              }
              renderCards={(searchValue: string) =>
                getColumnCards(column.id, searchValue).map((card) => (
                  <Card
                    card={card}
                    columnId={column.id}
                    draggedCardId={draggedCard?.id}
                    handleCardDragStart={handleCardDragStart}
                    handleCardDragOver={handleCardDragOver}
                    handleCardDrop={handleCardDrop}
                    handleDragEnd={handleDragEnd}
                    dragOverCardId={dragOverCardId}
                    actions={
                      <>
                        <button
                          onClick={() => {
                            setEditingCard(card);
                            setIsCardModalOpen(true);
                          }}
                          className="text-gray-600 hover:text-gray-800 text-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteCard(card.id)}
                          className="text-red-600 hover:text-red-800 text-sm"
                        >
                          Delete
                        </button>
                      </>
                    }
                  />
                ))
              }
            />
          ))}

          {/* Unassigned Cards */}
          {showUnassigned && (
            <div className="bg-white rounded-lg shadow-md p-4 min-w-[300px]">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Unassigned Cards</h2>
              </div>
              <div className="space-y-2">
                {sortByOrder(
                  filteredCards.filter(
                    (card) =>
                      card.columnId === null ||
                      columns.every((col) => col.id !== card.columnId),
                  ),
                ).map((card) => (
                  <div
                    key={card.id}
                    draggable
                    onDragStart={(e) => handleCardDragStart(e, card)}
                    className="bg-gray-50 p-3 rounded border border-gray-200"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex gap-2">
                        <div className="cursor-grab active:cursor-grabbing mt-1">
                          <DragHandle />
                        </div>
                        <div>
                          <h3 className="font-medium">{card.title}</h3>
                          <p className="text-sm text-gray-600">
                            {card.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setEditingCard(card);
                            setIsCardModalOpen(true);
                          }}
                          className="text-gray-600 hover:text-gray-800 text-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteCard(card.id)}
                          className="text-red-600 hover:text-red-800 text-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modals */}
        {isColumnModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">
                  {editingColumn ? "Edit Column" : "Add Column"}
                </h2>
                <button
                  onClick={() => {
                    setIsColumnModalOpen(false);
                    setEditingColumn(null);
                  }}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (editingColumn) {
                    updateColumn(
                      editingColumn.id,
                      columnTitle,
                      editingColumn.order,
                    );
                  } else {
                    createColumn(columnTitle);
                  }

                  setIsColumnModalOpen(false);
                  setEditingColumn(null);
                  setColumnTitle("");
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Title
                  </label>
                  <input
                    type="text"
                    value={columnTitle}
                    onChange={(e) => setColumnTitle(e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                    required
                    autoFocus
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsColumnModalOpen(false);
                      setEditingColumn(null);
                    }}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
                  >
                    {editingColumn ? "Update" : "Create"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {isCardModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">
                  {editingCard ? "Edit Card" : "Add Card"}
                </h2>
                <button
                  onClick={() => {
                    setIsCardModalOpen(false);
                    setEditingCard(null);
                    setActiveColumnId(null);
                  }}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const columnId = editingCard ? cardColumnId : activeColumnId;

                  if (editingCard) {
                    updateCard(
                      editingCard.id,
                      cardTitle,
                      cardDescription,
                      columnId === "" ? null : columnId,
                      editingCard.order,
                    );
                  } else {
                    if (!columnId) {
                      return;
                    }
                    createCard(columnId, cardTitle, cardDescription);
                  }

                  setIsCardModalOpen(false);
                  setEditingCard(null);
                  setActiveColumnId(null);
                  setCardTitle("");
                  setCardDescription("");
                  setCardColumnId("");
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Title
                  </label>
                  <input
                    type="text"
                    value={cardTitle}
                    onChange={(e) => setCardTitle(e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                    required
                    autoFocus
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Description
                  </label>
                  <textarea
                    value={cardDescription}
                    onChange={(e) => setCardDescription(e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                    rows={3}
                    required
                  />
                </div>
                {editingCard && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Column
                    </label>
                    <select
                      value={cardColumnId}
                      onChange={(e) => setCardColumnId(e.target.value)}
                      className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                    >
                      <option value="">No Column</option>
                      {columns.map((column) => (
                        <option key={column.id} value={column.id}>
                          {column.title}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsCardModalOpen(false);
                      setEditingCard(null);
                      setActiveColumnId(null);
                    }}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
                  >
                    {editingCard ? "Update" : "Create"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
