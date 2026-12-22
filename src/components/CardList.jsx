import Card from './Card';

function CardList({ cards, onLike, onDelete }) {
  return (
    <>
      {cards.map((card) => (
        <Card key={card.id} card={card} onLike={onLike} onDelete={onDelete} />
      ))}
    </>
  );
}

export default CardList;
