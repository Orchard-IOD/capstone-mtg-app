import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../api/axios";
import CollectionCardSearch from "./CollectionCardSearch";
import CollectionCards from "./CollectionCards";
import { toast } from "react-toastify";

export default function CollectionDetail() {
  const { id } = useParams();
  const [collection, setCollection] = useState(null);

  // Single search state
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  // Fetch collection from backend
  const fetchCollection = async () => {
    try {
      const res = await API.get(`/collections/${id}`);
      setCollection(res.data);
    } catch (err) {
      toast.error("Failed to load collection");
    }
  };

  useEffect(() => {
    fetchCollection();
  }, [id]);

  if (!collection) return <p>Loading...</p>;

  // Add card to collection
  const handleCardSelect = async (cardId) => {
    try {
      const res = await API.post(`/collections/${collection._id}/cards/${cardId}`);

      // Update collection immediately from backend response
      if (res.data?.collection) {
        setCollection(res.data.collection);
      } else {
        fetchCollection();
      }

      // Clear search
      setQuery("");
      setResults([]);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add card");
    }
  };

  return (
    <div>
      <h2>
        {collection.name} ({collection.type})
      </h2>

      <CollectionCardSearch
        collectionId={collection._id}   
        query={query}
        setQuery={setQuery}
        results={results}
        setResults={setResults}
        onCardSelect={handleCardSelect}
      />

      <CollectionCards
        cards={collection.cards}
        collectionId={collection._id}
        collectionType={collection.type}
        commanderId={collection.commander}
        onRefresh={fetchCollection}
      />
    </div>
  );
}
