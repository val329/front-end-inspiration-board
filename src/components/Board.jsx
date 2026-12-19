import './Board.css';

const Board = ({ board_id, title, owner, selected, onBoardSelected }) => {
  const buttonClass = selected ? 'is-selected' : '';

  const boardButtonSelected = () => {
    onBoardSelected(board_id);
  };

  return (
    <li>
      <button
        className={`board-button ${buttonClass}`}
        onClick={boardButtonSelected}
      >
        {title} by {owner}
      </button>
    </li>
  );
};

export default Board;
