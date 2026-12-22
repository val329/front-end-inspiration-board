const API_URL = import.meta.env.VITE_APP_BACKEND_URL;
import axios from 'axios';
import BoardList from './components/BoardList.jsx';
import NewBoardForm from './components/NewBoardForm.jsx';
import { useState, useEffect } from 'react';
import './App.css';

// const BOARDS = [
//   { id: 1, title: 'Board 1', owner: 'Me' },
//   { id: 2, title: 'Board 2', owner: 'Me' },
//   { id: 3, title: 'Board 3', owner: 'Me' },
//   { id: 4, title: 'Board 4', owner: 'Me' },
// ];

const App = () => {
  // const [boards, setBoards] = useState(() =>
  //   boards.map((board, index) => ({ ...board, selected: index === 0 })),
  // );

  const [boards, setBoards] = useState([]);

  const [isNewBoardFormVisible, setIsNewBoardFormVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleBoardSelected = (id) => {
    setBoards((currentBoards) =>
      currentBoards.map((board) => ({
        ...board,
        selected: board.id === id,
      })),
    );
  };

  const handleToggleBoard = () => {
    setIsNewBoardFormVisible((visible) => !visible);
  };

  const handleNewBoard = (data) => {
    createNewBoardAPI(data)
      .then((newBoard) => {
        setBoards((boardData) => [...boardData, newBoard]);
      })
      .catch((error) => {
        console.log(error);
        setErrorMessage(
          <section>
            {error.response?.data?.details ?? 'Could not create board'}
          </section>,
        );
      });
  };

  const createNewBoardAPI = (data) => {
    return axios
      .post(`${API_URL}/boards`, { description: '', ...data })
      .then((result) => {
        return convertFromAPI(result.data);
      });
  };

  const convertFromAPI = (apiBoard) => {
    const newBoard = {
      ...apiBoard,
      id: apiBoard.board_id ? apiBoard.board_id : null,
      title: apiBoard.title ? apiBoard.title : 'Unknown',
      owner: apiBoard.owner ? apiBoard.owner : 'Unknown',
    };
    return newBoard;
  };

  // API call - Get all boards
  useEffect(() => {
    axios
      .get(`${API_URL}/boards`)
      .then((response) => {
        console.log(response);
        setBoards(response.data.map(convertFromAPI));
      })
      .catch((error) => {
        console.log(error);
        setErrorMessage(<section>{error.response.data.message}</section>);
      });
  }, []);

  return (
    <div id="App" className="inspiration-app">
      <header className="page-header">GET inspired</header>

      <main className="workspace">
        <aside className="sidebar" aria-label="Boards">
          <nav className="board-list" aria-label="Your boards">
            <BoardList
              boards={boards}
              onBoardSelected={handleBoardSelected}
            ></BoardList>
          </nav>
          <button
            type="button"
            className="sidebar-plus"
            aria-hidden="true"
            onClick={handleToggleBoard}
          >
            Add new board
          </button>
          {isNewBoardFormVisible && (
            <NewBoardForm onNewBoard={handleNewBoard} />
          )}
        </aside>

        <section className="board-content">
          <div className="board-toolbar">
            <button className="toolbar-action" type="button">
              Add board background
            </button>
          </div>

          <div className="card-grid">
            <span className="inspiration-card">
              <p className="card-title">Card</p>
            </span>
            <span className="inspiration-card">
              <p className="card-title">Card</p>
            </span>
            <span className="inspiration-card">
              <p className="card-title">Card</p>
            </span>

            <button
              className="add-card-tile guide-target"
              type="button"
              aria-label="Add a card"
            >
              +
            </button>

            <form className="create-card-form guide-target"></form>
          </div>
        </section>
      </main>

      <footer className="page-footer">Ada Developers Academy, 2026</footer>
    </div>
  );
};

export default App;
