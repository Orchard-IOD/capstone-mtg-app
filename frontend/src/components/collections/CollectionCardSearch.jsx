import API from "../../api/axios";
import CollectionSearchCard from "./CollectionSearchCard";
import { toast } from "react-toastify";

export default function CollectionCardSearch({
  collectionId,
  query,
  setQuery,
  results,
  setResults,
  onCardSelect,
}) {
  const search = async () => {
    if (!query.trim()) return;
    try {
      const res = await API.get(`/cards/search?q=${query}`);
      setResults(res.data);
    } catch (err) {
      console.error("Search error", err);
      toast.error("Failed to search saved cards");
    }
  };

  const handleAdd = async (cardId) => {
    if (!collectionId) return toast.error("No collection selected");
    await onCardSelect(cardId);
    setResults([]);
    setQuery("");
  };

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search your saved cards"
      />
      <button onClick={search}>Search</button>

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {results.map((card) => (
          <CollectionSearchCard
            key={card._id}
            card={card}
            collectionId={collectionId} // <-- pass collectionId here
            onSaved={() => {
              setResults([]);
              setQuery("");
            }}
            onAdd={() => handleAdd(card._id)}
          />
        ))}
      </div>
    </div>
  );
}
