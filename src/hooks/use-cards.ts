import { useEffect, useState } from "react";
import { API_BASE_URL } from "../constants";

export interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

export function useCards() {
  const [cards, setCards] = useState<Card[]>([]);

  useEffect(() => {
    const fetchCards = async () => {
      const response = await fetch(`${API_BASE_URL}/cards`);
      const data = await response.json();
      setCards(data);
    };

    fetchCards();
  }, []);

  const createCard = async (
      columnId: string,
      title: string,
      description: string,
    ) => {
      const newCard = {
        id: crypto.randomUUID(),
        columnId,
        title,
        description,
        order: cards.filter((card) => card.columnId === columnId).length,
      };
  
      await fetch(`${API_BASE_URL}/cards`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newCard),
      });
  
      setCards([...cards, newCard]);
    };
  
    const updateCard = async (
      id: string,
      title: string,
      description: string,
      columnId: string | null,
      order: number,
    ) => {
      const response = await fetch(`${API_BASE_URL}/cards/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, columnId, order }),
      });
      const updatedCard = await response.json();
      setCards(cards.map((card) => (card.id === id ? updatedCard : card)));
    };
  
    const deleteCard = async (id: string) => {
      await fetch(`${API_BASE_URL}/cards/${id}`, { method: "DELETE" });
      setCards(cards.filter((card) => card.id !== id));
    };

  return {cards, setCards, createCard, updateCard, deleteCard}
}
