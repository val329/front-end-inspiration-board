import './App.css';
import BoardList from './components/BoardList.jsx';
import { useState, useEffect } from 'react';

const BOARDS = [
  { id: 1, title: 'Board 1', owner: 'Me' },
  { id: 2, title: 'Board 2', owner: 'Me' },
  { id: 3, title: 'Board 3', owner: 'Me' },
  { id: 4, title: 'Board 4', owner: 'Me' },
];

const App = () => {
  const [boards, setBoards] = useState(() =>
    BOARDS.map((board, index) => ({ ...board, selected: index === 0 })),
  );

  const handleBoardSelected = (id) => {
    setBoards((currentBoards) =>
      currentBoards.map((board) => ({
        ...board,
        selected: board.id === id,
      })),
    );
  };

  // API call - Get all boards
  useEffect(() => {
    axios
      .get(API_URL)
      .then((response) => {
        console.log(response);
        setBoards(response.data);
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
            {/* <NewBoardForm onNewBoard={handleNewBoard} /> */}
          </nav>

          <span className="sidebar-plus" aria-hidden="true">
            Add new board
          </span>

          <form className="create-board-form guide-target">
            <label>
              <span className="sr-only">Board title</span>
              <input
                // value={boardTitle}
                // onChange={(event) => setBoardTitle(event.target.value)}
                placeholder="Title"
              />
            </label>
            <label>
              <span className="sr-only">Board owner</span>
              <input
                // value={boardOwner}
                // onChange={(event) => setBoardOwner(event.target.value)}
                placeholder="Owner"
              />
            </label>
            <button className="small-action" type="submit">
              Create
            </button>
          </form>
        </aside>

        <section className="board-content">
          <div className="board-toolbar">
            <button className="toolbar-action" type="button">
              Add board background
            </button>
          </div>

          <div className="card-grid">
            <span class="inspiration-card">
              <p class="card-title">Card</p>
            </span>
            <span class="inspiration-card">
              <p class="card-title">Card</p>
            </span>
            <span class="inspiration-card">
              <p class="card-title">Card</p>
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
