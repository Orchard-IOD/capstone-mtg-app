import { useContext, useState, useEffect } from "react";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function SearchCards() {
  const { user, logout } = useContext(AuthContext); // get current user from auth context
  const [query, setQuery] = useState(""); // search input state
  const [cards, setCards] = useState([]); // cards returned from scryfall state
  const [savedCards, setSavedCards] = useState(new Set()); // track saved card IDs
  const [loading, setLoading] = useState(false); // loading state during search

  // fetch saved cards on load if logged in
  useEffect(() => {
    if (!user) {
      setSavedCards(new Set());
      return;
    }

    // get all saved cards for a particular user
    const fetchSavedCards = async () => {
      try {
        const res = await API.get("/cards/saved"); // get users cards from b-end
        const ids = res.data.map((c) => c.scryfallId); // get SF ids and store as a Set
        setSavedCards(new Set(ids));
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch saved cards");
      }
    };
    fetchSavedCards();
  }, [user]);

  // search Scryfall cards using backend proxy
  const search = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await API.get(`/cards/sf/search?q=${query}`); // /sf/ denotes SF API
      setCards(res.data || []);
      if (res.data?.length === 0) toast.info("No results found");
    } catch (err) {
      console.error(err);
      toast.error("Card search failed");
    } finally {
      setLoading(false);
    }
  };

  // save or remove a card when clicked
  const handleCardClick = async (card) => {
    if (!user) {
      toast.info("Login to save cards");
      return;
    }

    const isSaved = savedCards.has(card.id);

    try {
      if (isSaved) {
        await API.delete("/cards/delete", {
          data: { scryfallId: card.id },
        });

        // remove card from saved cards/ card vault
        setSavedCards((prev) => {
          const copy = new Set(prev);
          copy.delete(card.id);
          return copy;
        });

        toast.info(`${card.name} removed from saved cards`);
      } else { // save card and add to Set
        console.log("Saving card:", card.id, card.name);
        await API.post("/cards/save", { scryfallId: card.id });
        setSavedCards((prev) => new Set(prev).add(card.id));
        toast.success(`${card.name} saved!`);
      }
    } catch (err) {
      const msg = err.response?.data?.message || "Error updating card";
      toast.error(msg);
    }
  };


  return (
    <div>
      <h2>Card Vault owner: {user ? user.userName : "Guest"} </h2>
      <h3>{user ? "Search Cards to store in your vault" : "Search for a MTG Card"}</h3>

      {/* search input */}
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search MTG cards"
        onKeyDown={(e) => e.key === "Enter" && search()}
      />

      {/* search button */}
      <button onClick={search} disabled={!query.trim()}>
        Search
      </button>

      {/* card results - TODO replace this using Card components */}
      <ul style={{ display: "flex", flexWrap: "wrap", listStyleType: "none"}}>
        {cards.map((card) => (
          <li
            key={card.id}
            onClick={() => handleCardClick(card)}
            style={{
              position: "relative",
              margin: "0.5rem",
              cursor: "pointer",
              border: savedCards.has(card.id)
                ? "2px solid green"
                : "1px solid #ccc",
              padding: "0.25rem",
              positwidth: "120px",
              textAlign: "center",
            }}
          >
            <img
              src={card.image_uris?.small}
              alt={card.name}
              style={{ width: "200px", borderRadius: "12px" }}
            />
            

            {savedCards.has(card.id) && (
              <span
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  color: "green",
                  fontWeight: "bold",
                  background: "white",
                  borderRadius: "50%",
                  padding: "0 0.25rem",
                }}
              >
                ✓
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
