import BoardList from './components/BoardList.jsx';
import NewBoardForm from './components/NewBoardForm.jsx';
import NewCardForm from './components/NewCardForm.jsx';
import CardList from './components/CardList.jsx';
import { useState, useEffect } from 'react';
import { getBoards, createBoard } from './services/boardService.js';
import {
  getCards,
  createCard,
  likeCard,
  deleteCard,
} from './services/cardService.js';
import SortDropdown from './components/SortDropdown.jsx';
import sortCards from './utils/sortCards.js';

import './App.css';
import backgroundImg from '../public/background.jpg';

const App = () => {
  const [boards, setBoards] = useState([]);
  const [cards, setCards] = useState([]);
  const [selectedBoardId, setSelectedBoardId] = useState(null);
  const [isNewBoardFormVisible, setIsNewBoardFormVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Store the current sorting option
  const [sortBy, setSortBy] = useState('most-liked');

  const handleBoardSelected = (id) => {
    setSelectedBoardId(id);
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

  // Create a new card
  const handleNewCard = (message) => {
    if (selectedBoardId === null) {
      return;
    }
    createCard(selectedBoardId, message)
      .then((newCard) => {
        setCards((cardData) => [...cardData, newCard]);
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

  // Add one like to a card
  const handleLike = (cardId) => {
    likeCard(cardId)
      .then(() => {
        setCards((currentCards) =>
          currentCards.map((card) =>
            card.id === cardId
              ? { ...card, likes_count: card.likes_count + 1 }
              : card,
          ),
        );
      })
      .catch((error) => {
        console.log(error);
        setErrorMessage(
          <section>
            {error.response?.data?.details ?? 'Could not like a card'}
          </section>,
        );
      });
  };

  // Delete a card
  const handleDeleteCard = (cardId) => {
    deleteCard(cardId)
      .then(() => {
        setCards((currentCards) =>
          currentCards.filter((card) => card.id !== cardId),
        );
      })
      .catch((error) => {
        console.log(error);
        setErrorMessage(
          <section>
            {error.response?.data?.details ?? 'Could not delete card'}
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

  // Load the boards at start
  useEffect(() => {
    getBoards()
      .then(setBoards)
      .catch((error) => {
        console.log(error);
        setErrorMessage(<section>{error.response.data.message}</section>);
      });
  }, []);

  // Load cards whenever the selected board changes
  useEffect(() => {
    if (selectedBoardId === null) {
      return;
    }
    getCards(selectedBoardId)
      .then(setCards)
      .catch((error) => {
        console.log(error);
        setErrorMessage(error.response?.data?.error ?? 'Could not load cards.');
      });
  }, [selectedBoardId]);

  return (
    <div id="App" className="inspiration-app">
      <header className="page-header">GET inspired</header>

      <main className="workspace">
        <aside className="sidebar" aria-label="Boards">
          <nav className="board-list" aria-label="Your boards">
            <BoardList
              boards={boards}
              selectedBoardId={selectedBoardId}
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
              // onClick={() => uploadImage(board.id)}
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
            <h2>
              {boards.find((board) => board.id === selectedBoardId)?.title ??
                'Select a board'}
            </h2>
            <SortDropdown sortBy={sortBy} onSortChange={setSortBy} />
            <NewCardForm onSubmit={handleNewCard} />
            <CardList
              cards={cards}
              onLike={handleLike}
              onDelete={handleDeleteCard}
            ></CardList>
            {/* <CardList
              cards={sortedCards}
              onLike={handleLike}
              onDelete={handleDelete}
            /> */}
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
