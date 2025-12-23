import API from "../../api/axios";
import CollectionSearchCard from "./CollectionSearchCard";
import { toast } from "react-toastify";

// component to search and add saved cards to a collection
export default function CollectionCardSearch({
  collectionId,
  query,
  setQuery,
  results,
  setResults,
  onCardSelect,
}) {
  // search saved cards via backend API
  const search = async () => {
    if (!query.trim()) return; //stop empty search 
    try {
      const res = await API.get(`/cards/search?q=${query}`);
      setResults(res.data); // store search results
    } catch (err) {
      // log and show error
      console.error("Search error", err);
      toast.error("Failed to search saved cards");
    }
  };

  // add selected card to collection
  const handleAdd = async (cardId) => {
    if (!collectionId) return toast.error("No collection selected");
    await onCardSelect(cardId);
    // clear reults after add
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
