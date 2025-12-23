import API from "../../api/axios";
import { toast } from "react-toastify";
import validateCommanderIsLegendary from "../../validators/validateCommanderIsLegendary";

export default function CollectionCard({
  card,
  showQuantity,
  quantity,
  collectionId,
  collectionType,
  commanderId,
  onRefresh, // prop passed down from CollectionDetail component, calls fetchCollection()
}) {
  const showQuantityControls = collectionType !== "Commander";

  // Toggle commander: set or unset
  const handleSetOrUnsetCommander = async () => {
    try {
      if (commanderId === card._id) {
        // currently commander → unset
        await API.patch(`/collections/${collectionId}/unset-commander`);
        toast.info(`${card.name} is no longer the Commander`);
      } else {
        // set as commander
        await API.patch(`/collections/${collectionId}/commander/${card._id}`);
        toast.success(`${card.name} is now the Commander!`);
      }
      if (onRefresh) onRefresh();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update commander");
    }
  };

  const updateQuantity = async (newQty) => {
    if (newQty < 1) return;
    try {
      await API.patch(
        `/collections/${collectionId}/cards/${card._id}/quantity`,
        {
          quantity: newQty,
        }
      );
      onRefresh();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update quantity");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Remove "${card.name}" from this collection?`)) return;
    try {
      await API.delete(`/collections/${collectionId}/cards/${card._id}`);
      toast.success(`${card.name} removed`);
      onRefresh();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to remove card");
    }
  };

  return (
    <div
      className="collection-card"
      style={{
        border: commanderId === card._id ? "2px solid gold" : "1px solid #444",
        borderRadius: "8px",
        padding: "8px",
        margin: "6px",
        width: "180px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Image */}
      <img
        src={card.smallImageUrl || card.imageUrl}
        alt={card.name}
        style={{ width: "100%", borderRadius: "6px" }}
      />

      {/* Info */}
      <div style={{ marginTop: "6px" }}>
        <p style={{ margin: 0, fontWeight: "bold" }}>{card.name}</p>
        <p style={{ margin: "2px 0", fontSize: "0.8rem", opacity: 0.8 }}>
          {card.typeLine}
        </p>
      </div>

      {/* Quantity line */}
      {showQuantityControls && (
        <p style={{ margin: "6px 0 0", fontSize: "0.85rem", fontWeight: 500 }}>
          Qty: {quantity}
        </p>
      )}

      {/* Bottom actions */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "6px",
        }}
      >
        {/* Quantity controls */}
        {showQuantityControls ? (
          <div style={{ display: "flex", gap: "6px" }}>
            <button onClick={() => updateQuantity(quantity - 1)}>−</button>
            <button onClick={() => updateQuantity(quantity + 1)}>+</button>
          </div>
        ) : (
          <span /> // keeps delete aligned right
        )}

        {/* Delete button */}
        <button
          onClick={handleDelete}
          title="Remove card"
          style={{
            background: "transparent",
            border: "none",
            color: "#f55",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          🗑
        </button>
      </div>

      {/* Commander badge clickable */}
      {collectionType === "Commander" && (
        <button
          onClick={handleSetOrUnsetCommander}
          style={{ marginTop: "6px", width: "100%" }}
        >
          {commanderId === card._id ? (
            <>
              <span style={{ color: "gold", fontWeight: "bold" }}>
                ★ Commander
              </span>{" "}
              (click to unset)
            </>
          ) : validateCommanderIsLegendary(card) && !commanderId ? (
            "Set as Commander"
          ) : null}
        </button>
      )}
    </div>
  );
}
