import Board from './Board.jsx';
import './BoardList.css';

const BoardList = ({ boards, onBoardSelected }) => {
  const getBoardList = (boards) => {
    return boards.map((board) => {
      return (
        <Board
          // key={board.id}
          board_id={board.id}
          title={board.title}
          owner={board.owner}
          selected={board.selected}
          onBoardSelected={onBoardSelected}
        />
      );
    });
  };

  return <ul className="board-list">{getBoardList(boards)}</ul>;
};

export default BoardList;
