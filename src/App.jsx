import BoardList from './components/BoardList.jsx';
import NewBoardForm from './components/NewBoardForm.jsx';
import NewCardForm from './components/NewCardForm.jsx';
import CardList from './components/CardList.jsx';
import { useState, useEffect } from 'react';
import { getBoards, createBoard } from './services/boardService.js';
import { getCards } from './services/cardService.js';
import './App.css';
import backgroundImg from '../public/background.jpg';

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

  const uploadImageStyle = {
    width: '100%',
    // height: '400px',
    backgroundImage: `url(${backgroundImg})`,
  };

  const handleUploadImage = (id) => {};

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

        <section className="board-content" style={uploadImageStyle}>
          <div className="board-toolbar">
            <button
              className="toolbar-action"
              type="button"
              onClick={() => uploadImage(board.id)}
            >
              Add board background
            </button>
            {/* Input element to select an image file */}
            {/* <input
              type="file"
              name="myImage"
              // Event handler to capture file selection and update the state
              onChange={(event) => {
                console.log(event.target.files[0]); // Log the selected file
                setSelectedImage(event.target.files[0]); // Update the state with the selected file
              }}
            /> */}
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
            <NewCardForm></NewCardForm>

            <form className="create-card-form guide-target"></form>
          </div>
        </section>
      </main>

      <footer className="page-footer">Ada Developers Academy, 2026</footer>
    </div>
  );
};

export default App;
