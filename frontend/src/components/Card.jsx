import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import API from "../api/axios";
import { toast } from "react-toastify";

// card component: displays a card and allows save/remove 
export default function Card({
  card,
  initiallySaved = false,
  showSavedIndicator = true,
  enableToggle = true
}) {
  // current authenticated user
  const { user } = useContext(AuthContext);

  // track saved state
  const [isSaved, setIsSaved] = useState(initiallySaved);

  // handle clicking the card to save or remove 
  const handleClick = async () => {
    if (!enableToggle) return;

    // check login to save cards
    if (!user) {
      toast.info("Login to save cards");
      return;
    }

    try {
      // remove card from saved cards
      if (isSaved) {
        await API.delete("/cards/delete", {
          data: { scryfallId: card.scryfallId || card.id }
        });
        setIsSaved(false);
        toast.info(`${card.name} removed from saved cards`);
      } else {
        // save card to users vault
        await API.post("/cards/save", {
          scryfallId: card.scryfallId || card.id
        });
        setIsSaved(true);
        toast.success(`${card.name} saved`);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Error updating card");
    }
  };

  return (
    <div
      onClick={handleClick}
      style={{
        margin: "0.5rem",
        cursor: enableToggle ? "pointer" : "default",
        border: "1px solid #ccc", 
        padding: "0.25rem",
        position: "relative",
        width: "150px"
      }}
    >
      <img
        src={card.smallImageUrl || card.image_uris?.small}
        alt={card.name}
        style={{ width: "100%" }}
      />

      {showSavedIndicator && isSaved && (
        <span
          style={{
            position: "absolute",
            top: 4,
            right: 6,
            fontSize: "1.2rem"
          }}
        >
          ★
        </span>
      )}
    </div>
  );
}
