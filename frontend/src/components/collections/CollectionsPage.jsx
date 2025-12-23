import { useEffect, useState } from "react";
import API from "../../api/axios";
import CreateCollectionForm from "../collections/CreateCollectionForm";
import { Link } from "react-router-dom";

// collections homepage cpmponent - create and link to individual collections
export default function CollectionsPage() {
  const [collections, setCollections] = useState([]);

  const fetchCollections = async () => {
    try {
      const res = await API.get("/collections/user");
      setCollections(res.data); // res.data must be an array of collections
    } catch (err) {
      console.error("Error fetching collections:", err);
    }
  };

  useEffect(() => {
    fetchCollections();
  }, []);

  return (
    <div>
      <h2>My Collections</h2>

      <CreateCollectionForm onCreated={fetchCollections} />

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
