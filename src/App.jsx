import BoardList from './components/BoardList.jsx';
import NewBoardForm from './components/NewBoardForm.jsx';
import CardList from './components/CardList.jsx';
import { useState, useEffect } from 'react';
import { getBoards, createBoard } from './services/boardService.js';
import { getCards } from './services/cardService.js';
import './App.css';

const App = () => {
  const [boards, setBoards] = useState([]);
  const [cards, setCards] = useState([]);
  const [isNewBoardFormVisible, setIsNewBoardFormVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleBoardSelected = (id) => {
    setBoards((currentBoards) =>
      currentBoards.map((board) => ({
        ...board,
        selected: board.id === id,
      })),
    );
    getCards(id)
      .then(({ data }) => setCards(data))
      .catch((error) => {
        console.error(error);
        setCards([]);
        setErrorMessage(
          <section>
            {error.response?.data?.message ?? 'Could not load cards'}
          </section>,
        );
      });
  };

  const handleBoardVisibility = () => {
    setIsNewBoardFormVisible((visible) => !visible);
  };

  const handleNewBoard = (data) => {
    createBoard(data)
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

  useEffect(() => {
    getBoards()
      .then(setBoards)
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
            onClick={handleBoardVisibility}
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
            <CardList cards={cards}></CardList>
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
