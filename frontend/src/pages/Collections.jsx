import { useState, useEffect } from "react";
import { createCollection, getUserCollections } from "../api/collections.api";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Collections() {
  const { user } = useAuth();
  const [collections, setCollections] = useState([]);
  const [collectionName, setCollectionName] = useState(""); // ← define state
  const [collectionType, setCollectionType] = useState("Standard"); // default type

  useEffect(() => {
    const fetchCollections = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const res = await getUserCollections(token);
        setCollections(res.data);
      } catch (err) {
        console.error(err);
        alert("Error fetching collections");
      }
    };

    fetchCollections();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) return alert("Please login first");

    try {
      const res = await createCollection(
        {
          name: collectionName,
          type: collectionType,
          userId: user.id,
          cards: [],
        },
        token
      );
      alert("Collection created!");
      setCollections((prev) => [...prev, res.data]);
      setCollectionName(""); // reset form
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error creating collection");
    }
  };

  return (
    <div>
      <h2>Your Collections</h2>

      <form onSubmit={handleCreate}>
        <input
          placeholder="Collection Name"
          value={collectionName}
          onChange={(e) => setCollectionName(e.target.value)}
        />
        <select
          value={collectionType}
          onChange={(e) => setCollectionType(e.target.value)}
        >
          <option value="Standard">Standard</option>
          <option value="Commander">Commander</option>
        </select>
        <button type="submit">Create Collection</button>
      </form>

      <ul>
        {collections.map((c) => (
          <li key={c._id}>
            <Link to={`/collections/${c._id}`}>
              {c.name} ({c.type})
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
