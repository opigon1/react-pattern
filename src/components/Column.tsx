import { useState } from "react";
import { Card, Column as ColumnType } from "../types";
import { DragHandle } from "./DrugHandle";

type ColumnProps = {
  column: ColumnType;
  dragOverColumnId: string | null;
  draggedCard: Card | null;
  handleColumnDragStart: (
    e: React.DragEvent<HTMLDivElement>,
    column: ColumnType,
  ) => void;
  handleColumnDragOver: (
    e: React.DragEvent<HTMLDivElement>,
    columnId: string,
  ) => void;
  handleColumnDrop: (
    e: React.DragEvent<HTMLDivElement>,
    columnId: string,
  ) => void;
  handleDragEnd: () => void;
  handleCardDragOver: (
    e: React.DragEvent<HTMLDivElement>,
    cardId: string,
  ) => void;
  handleCardDrop: (
    e: React.DragEvent,
    targetColumnId: string,
    targetCardId?: string,
  ) => void;
  footer: React.ReactNode;
  renderCards: (searchValue: string) => React.ReactNode;
  columnActions: React.ReactNode;
};

export const Column = ({
  column,
  draggedCard,
  dragOverColumnId,
  handleColumnDragOver,
  handleColumnDragStart,
  handleColumnDrop,
  handleCardDragOver,
  handleDragEnd,
  handleCardDrop,
  footer,
  renderCards,
  columnActions,
}: ColumnProps) => {
  const [searchValue, setSearchValue] = useState<string>("");
  return (
    <div
      key={column.id}
      draggable
      onDragStart={(e) => handleColumnDragStart(e, column)}
      onDragOver={(e) => handleColumnDragOver(e, column.id)}
      onDrop={(e) => handleColumnDrop(e, column.id)}
      onDragEnd={handleDragEnd}
      className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
        dragOverColumnId === column.id ? "border-2 border-blue-500" : ""
      }`}
    >
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div className="cursor-grab active:cursor-grabbing">
            <DragHandle />
          </div>
          <h2 className="text-lg font-semibold">{column.title}</h2>
        </div>

        {columnActions}
      </div>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Search in column..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          className="w-full px-3 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>

      <div
        className={`space-y-2 min-h-[50px] ${
          draggedCard && column.id.length === 0
            ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
            : ""
        }`}
        onDragOver={(e) => handleCardDragOver(e, column.id)}
        onDrop={(e) => handleCardDrop(e, column.id)}
      >
        {renderCards(searchValue)}

        {footer}
      </div>
    </div>
  );
};
