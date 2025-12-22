import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";
import { toast } from "react-toastify";

export default function CollectionDetail() {
  const { id } = useParams();
  const [collection, setCollection] = useState(null);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const fetchCollection = async () => {
    const res = await API.get(`/collections/${id}`);
    setCollection(res.data);
  };

  useEffect(() => {
    fetchCollection();
  }, [id]);

  const search = async () => {
    const res = await API.get(`/cards/sf/search?q=${query}`);
    setResults(res.data);
  };

  const addCard = async (scryfallId) => {
    try {
      await API.post(`/collections/${id}/cards`, {
        scryfallId,
        quantity: 1,
      });
      toast.success("Card added");
      fetchCollection();
    } catch (err) {
      toast.error(err.response?.data?.message);
    }
  };

  if (!collection) return null;

  return (
    <div>
      <h2>{collection.name}</h2>

      <h3>Search cards</h3>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search Scryfall"
      />
      <button onClick={search}>Search</button>

      <ul>
        {results.map((card) => (
          <li key={card.id}>
            {card.name}
            <button onClick={() => addCard(card.id)}>Add</button>
          </li>
        ))}
      </ul>

      <h3>Cards in collection</h3>
      <ul>
        {collection.cards.map((entry) => (
          <li key={entry.card._id}>
            {entry.card.name} × {entry.quantity}
          </li>
        ))}
      </ul>
    </div>
  );
}
