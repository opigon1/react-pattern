import { useState } from "react";
import { sortByOrder } from "../utils";
import { Card } from "../types";

export function useFilterCards(cards: Card[]) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCards = cards.filter(
    (card) =>
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const getColumnCards = (columnId: string, searchValue: string = "") => {
    const columnSearch = searchValue?.toLowerCase() || "";
    return sortByOrder(
      filteredCards.filter(
        (card) =>
          card.columnId === columnId &&
          (columnSearch === "" ||
            card.title.toLowerCase().includes(columnSearch) ||
            card.description.toLowerCase().includes(columnSearch)),
      ),
    );
  };

  return { searchQuery, setSearchQuery, getColumnCards, filteredCards };
}
