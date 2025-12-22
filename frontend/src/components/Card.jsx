// Card.jsx
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import API from "../api/axios";
import { toast } from "react-toastify";

export default function Card({
  card,
  initiallySaved = false,
  showSavedIndicator = true,
  enableToggle = true
}) {
  const { user } = useContext(AuthContext);
  const [isSaved, setIsSaved] = useState(initiallySaved);

  const handleClick = async () => {
    if (!enableToggle) return;

    if (!user) {
      toast.info("Login to save cards");
      return;
    }

    try {
      if (isSaved) {
        await API.delete("/cards/delete", {
          data: { scryfallId: card.scryfallId || card.id }
        });
        setIsSaved(false);
        toast.info(`${card.name} removed from saved cards`);
      } else {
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
        border: "1px solid #ccc", // 🔴 no green border anymore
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
