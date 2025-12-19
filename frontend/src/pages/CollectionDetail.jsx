import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCollectionById, addCardToCollection } from "../api/collections.api";
import { getSavedCards } from "../api/cards.api";
import { updateCardQuantity } from "../api/collections.api";


export default function CollectionDetail() {
  const { collectionId } = useParams();

  const [collection, setCollection] = useState(null);
  const [savedCards, setSavedCards] = useState([]);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const token = localStorage.getItem("token");

  // fetch collection
  useEffect(() => {
    const load = async () => {
      const res = await getCollectionById(collectionId, token);
      setCollection(res.data);
    };
    load();
  }, [collectionId]);

  // fetch saved cards
  useEffect(() => {
    const loadSaved = async () => {
      const res = await getSavedCards(token);
      setSavedCards(res.data);
    };
    loadSaved();
  }, []);

//   useEffect(() => {
//     console.log("savedCards:", savedCards);
//   }, [savedCards]);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("query:", query);
    console.log("savedCards length:", savedCards.length);

    const filtered = savedCards.filter((card) =>
      card.name.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
  };

  const handleAdd = async (cardId) => {
    try {
      await addCardToCollection(collectionId, cardId, token);

      const addedCard = savedCards.find((c) => c._id === cardId);

      //   reset search form
      setQuery("");
      setResults([]);

      setCollection((prev) => ({
        ...prev,
        cards: [
          ...prev.cards,
          {
            card: addedCard,
            quantity: 1,
          },
        ],
      }));

      alert("Card added to collection");
    } catch (err) {
      console.error("Add card error:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Error adding card");
    }
  };
  

  const updateQty = async (cardId, quantity) => {
  if (quantity < 1) return;

  try {
    const res = await updateCardQuantity(collectionId, cardId, quantity, token);

    setCollection(res.data.collection);
  } catch (err) {
    alert(err.response?.data?.message || "Error updating quantity");
  }
};

  if (!collection) return <p>Loading...</p>;

  return (
    <div>
      <h2>{collection.name}</h2>
      <p>Type: {collection.type}</p>

      {/* SEARCH SAVED CARDS */}
      <h3>Add card from saved cards</h3>

      <form onSubmit={handleSearch}>
        <input
          placeholder="Search saved cards..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <ul>
        {results.map((card) => (
          <li key={card._id}>
            <img src={card.smallImageUrl} width="80" />
            {card.name}
            <button onClick={() => handleAdd(card._id)}>Add</button>
          </li>
        ))}
      </ul>

      {/* COLLECTION CARDS */}
      <h3>Cards in this collection</h3>
      <ul>
        {collection.cards.map((entry) => (
          <li key={entry.card._id}>
            <img src={entry.card.imageUrl} alt={entry.card.name} width={120} />
            <strong>{entry.card.name}</strong> Qnty: {entry.quantity}
            <button
              onClick={() => updateQty(entry.card._id, entry.quantity + 1)}
            >
              +
            </button>
            <button
              onClick={() => updateQty(entry.card._id, entry.quantity - 1)}
            >
              −
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
