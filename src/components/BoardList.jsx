import Board from './Board.jsx';
import './BoardList.css';

const BoardList = ({ boards, selectedBoardId, onBoardSelected }) => {
  const getBoardList = (boards) => {
    return boards.map((board) => {
      return (
        <Board
          key={board.id}
          board_id={board.id}
          title={board.title}
          owner={board.owner}
          image_key={board.image}
          selected={board.id === selectedBoardId}
          onBoardSelected={onBoardSelected}
        />
      );
    });
  };

  return <ul className="board-list">{getBoardList(boards)}</ul>;
};

export default BoardList;
