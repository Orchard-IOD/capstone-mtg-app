import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../api/axios";
import CollectionCardSearch from "./CollectionCardSearch";
import CollectionCards from "./CollectionCards";
import { toast } from "react-toastify";

export default function CollectionDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [collection, setCollection] = useState(null);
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

  // Delete collection
  const handleDeleteCollection = async () => {
    if (!window.confirm(`Delete collection "${collection.name}"?`)) return;

    try {
      await API.delete(`/collections/${collection._id}`);
      toast.success(`Collection "${collection.name}" deleted`);
      navigate("/collections-page"); // Go back to collections list
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete collection");
    }
  };

  // Validate collection
  const handleValidateCollection = async () => {
    try {
      const res = await API.post(`/collections/${collection._id}/validate`);
      toast.success(res.data.message || "Collection is valid");
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Collection validation failed"
      );
      if (err.response?.data?.errors) {
        console.error("Validation errors:", err.response.data.errors);
      }
      if (err.response?.data?.warnings) {
        console.warn("Validation warnings:", err.response.data.warnings);
      }
    }
  };

  return (
     <div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          marginBottom: "12px",
        }}
      >
        <h2 style={{ margin: 0 }}>
          {collection.name} ({collection.type})
        </h2>

        <button onClick={handleValidateCollection}>Validate</button>
        <button
          onClick={handleDeleteCollection}
          style={{ color: "#f55" }}
        >
          Delete
        </button>
      </div>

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
