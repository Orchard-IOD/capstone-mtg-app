import { useState } from "react";
import API from "../../api/axios";
import { toast } from "react-toastify";

// card/s returned from search component
export default function CollectionSearchCard({ card, collectionId, onSaved, onAdd }) {
  const [saving, setSaving] = useState(false);
  const [hovered, setHovered] = useState(false);

  // add card to collection
  const handleSave = async () => {
    if (saving) return;
    setSaving(true);
    try {
      if (onAdd) {
        await onAdd(); // calls CollectionDetail.handleCardSelect
        toast.success(`${card.name} added!`);
      }
      if (onSaved) onSaved(card);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save card");
    } finally {
      setSaving(false);
    }
  };


  return (
    <div style={{display: "flex",justifyContent: "center", width: "100%"}}>
      <div
        className="search-card"
        style={{
          position: "relative",
          margin: "5px",
          cursor: saving ? "not-allowed" : "pointer",
        }}
        onClick={handleSave}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onKeyDown={(e) => e.key === "Enter" && handleSave()}
      >
        <img
          src={card.imageUrl || card.smallImageUrl}
          alt={card.name}
          style={{ width: "150px", height: "210px", borderRadius: "5px" }}
        />
        <p>Click to add to collection</p>

        {hovered && (
          <div
            className="hover-info"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundColor: "rgba(0,0,0,0.7)",
              color: "#fff",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "10px",
              textAlign: "center",
              borderRadius: "5px",
            }}
          >
            <p>{card.name}</p>
            <p>{card.typeLine}</p>
            {card.manaCost && <p>{card.manaCost}</p>}
          </div>
        )}
      </div>
    </div>
    
  );
}
