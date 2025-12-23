import CollectionCard from "./CollectionCard";

// component to house CollectionCard components
export default function CollectionCards({ cards, collectionId, collectionType, commanderId, onRefresh }) {
  if (!cards.length) return <p>No cards yet</p>;

  return (
    <div className="collection-cards" style={{ display: "flex", flex: 1, minWidth: 0, flexWrap: "wrap", gap: "10px" }}>
      {cards.map((entry) => (
        <CollectionCard
          key={entry.card._id}
          card={entry.card}
          showQuantity={true}
          quantity={entry.quantity}
          collectionId={collectionId}
          collectionType={collectionType}
          commanderId={commanderId}
          onRefresh={onRefresh}
        />
      ))}
    </div>
  );
}
