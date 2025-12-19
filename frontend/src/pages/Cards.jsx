import { useState } from "react";
import { searchCards, saveCard } from "../api/cards.api";

export default function Cards() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const res = await searchCards(query);
      setResults(res.data); // expecting array from Scryfall API
    } catch (err) {
      console.error("Search error:", err);
      alert("Error searching cards");
    }
  };

  const handleSave = async (card) => {
    const token = localStorage.getItem("token");
    if (!token) return alert("Please login first");

    try {
      const res = await saveCard(card, token);
      alert(res.data.message); // show success / "already saved"
    } catch (err) {
      console.error("Save error:", err);
      alert(err.response?.data?.message || "Error saving card");
    }
  };

  return (
    <div>
      <h2>Card Search</h2>
      <form onSubmit={handleSearch}>
        <input
          placeholder="Search card name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <ul>
        {results.map((card) => (
          <li key={card.id}>
            <img src={card.image_uris?.small} alt={card.name} />
            <span>{card.name}</span>
            <button onClick={() => handleSave(card)}>Save</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
