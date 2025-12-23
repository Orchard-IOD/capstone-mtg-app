// SavedCards.jsx to be renamed to CardVault in future dev
import { useEffect, useState } from "react";
import API from "../api/axios";
import Card from "./Card";

export default function SavedCards() {
  const [cards, setCards] = useState([]);

  // fetch saved cards once when component mounts
  useEffect(() => {
    const fetchSavedCards = async () => {
      const res = await API.get("/cards/saved"); // savedCards from b-end
      setCards(res.data); // store cards in state
    };

    fetchSavedCards();
  }, []);

  return (
    <div>
      <h2>Card Vault</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {cards.map(card => (
          <Card
            key={card._id}
            card={card}
            initiallySaved={true}
            showSavedIndicator={false} // ✅ no tick/star
            enableToggle={true}        // still clickable to remove
          />
        ))}
      </div>
    </div>
  );
}
