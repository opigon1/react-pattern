import { Card as CardType } from "../types";
import { DragHandle } from "./DrugHandle";

type CardProps = {
  card: CardType;
  columnId: string;
  draggedCardId: string | undefined,
  handleCardDragStart: (
    e: React.DragEvent<HTMLDivElement>,
    cardId: CardType,
  ) => void;
  handleCardDragOver: (
    e: React.DragEvent<HTMLDivElement>,
    cardId: string,
  ) => void;
  handleCardDrop: (
    e: React.DragEvent<HTMLDivElement>,
    columnId: string,
    cardId: string,
  ) => void;
  handleDragEnd: () => void;
  dragOverCardId: string | null;
  actions: React.ReactNode
};

export const Card = ({
  card,
  columnId,
  draggedCardId,
  handleCardDragOver,
  handleCardDragStart,
  handleCardDrop,
  handleDragEnd,
  dragOverCardId,
  actions
}: CardProps) => {
  return (
    <div
      key={card.id}
      draggable
      onDragStart={(e) => handleCardDragStart(e, card)}
      onDragOver={(e) => handleCardDragOver(e, card.id)}
      onDrop={(e) => handleCardDrop(e, columnId, card.id)}
      onDragEnd={handleDragEnd}
      className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${
        draggedCardId === card.id ? "opacity-50" : ""
      } ${dragOverCardId === card.id ? "border-t-4 border-t-blue-500" : ""}`}
    >
      <div className="flex justify-between items-start">
        <div className="flex gap-2">
          <div className="cursor-grab active:cursor-grabbing mt-1">
            <DragHandle />
          </div>
          <div>
            <h3 className="font-medium">{card.title}</h3>
            <p className="text-sm text-gray-600">{card.description}</p>
          </div>
        </div>
        <div className="flex gap-2">
            {actions}
        </div>
      </div>
    </div>
  );
};

export default Card;
