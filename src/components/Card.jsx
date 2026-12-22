function Card({ card, onLike, onDelete }) {
  return (
    <div className="inspiration-card">
      {/* Show the card message */}
      <p>{card.message}</p>

      {/* Show the number of likes */}
      <p>Likes: {card.likes_count}</p>

      {/* Tell the parent to add one like */}
      <button onClick={() => onLike(card.id)} className="like-button">
        +1 Like
      </button>

      {/* Tell the parent to delete this card */}
      <button onClick={() => onDelete(card.id)}>Delete</button>
    </div>
  );
}

export default Card;
