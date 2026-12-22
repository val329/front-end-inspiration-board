import { useState, useEffect } from 'react'
import axios from 'axios'

import BoardList from './components/BoardList.jsx'
import NewBoardForm from './components/NewBoardForm.jsx'
import CardList from './components/CardList.jsx'
import NewCardForm from './components/NewCardForm.jsx'
import SortDropdown from './components/SortDropdown.jsx'

import {
  getCards,
  createCard,
  likeCard,
  deleteCard,
} from './services/cardService.js'

import sortCards from './utils/sortCards.js'

import './App.css'

// Backend URL from the .env file
const API_URL = import.meta.env.VITE_APP_BACKEND_URL

const App = () => {
  // Store all boards
  const [boards, setBoards] = useState([])

  // Store the selected board ID
  const [selectedBoardId, setSelectedBoardId] = useState(null)

  // Store cards for the selected board
  const [cards, setCards] = useState([])

  // Store the current sorting option
  const [sortBy, setSortBy] = useState('most-liked')

  const [isNewBoardFormVisible, setIsNewBoardFormVisible] =
    useState(false)

  const [errorMessage, setErrorMessage] = useState('')

  // Convert the backend board data to frontend format
  const convertFromAPI = (apiBoard) => ({
    ...apiBoard,
    id: apiBoard.board_id,
  })

  // Convert the backend card data to frontend format
  const convertCardFromAPI = (apiCard) => ({
    ...apiCard,
    id: apiCard.card_id,
  })

  // Load all boards when the app starts
  useEffect(() => {
    axios
      .get(`${API_URL}/boards`)
      .then((response) => {
        const loadedBoards = response.data.map(
          (board, index) => ({
            ...convertFromAPI(board),
            selected: index === 0,
          }),
        )

        setBoards(loadedBoards)

        // Select the first board
        if (loadedBoards.length > 0) {
          setSelectedBoardId(loadedBoards[0].id)
        }
      })
      .catch((error) => {
        console.log(error)
        setErrorMessage(
          error.response?.data?.message ?? 'Could not load boards.',
        )
      })
  }, [])

  // Load cards whenever the selected board changes
  useEffect(() => {
  if (selectedBoardId === null) {
    return
  }
    let isActive = true

    getCards(selectedBoardId)
      .then((response) => {
        if (isActive) {
          const loadedCards = response.data.map(convertCardFromAPI)
          setCards(loadedCards)
        }
      })
      .catch((error) => {
        if (isActive) {
          console.log(error)
          setErrorMessage(
            error.response?.data?.error ?? 'Could not load cards.',
          )
        }
      })

    // Ignore an old request if the user selects another board
    return () => {
      isActive = false
    }
  }, [selectedBoardId])

  // Select a board
  const handleBoardSelected = (id) => {
    setSelectedBoardId(id)
    setErrorMessage('')

    setBoards((currentBoards) =>
      currentBoards.map((board) => ({
        ...board,
        selected: board.id === id,
      })),
    )
  }

  // Show or hide the new board form
  const handleToggleBoard = () => {
    setIsNewBoardFormVisible((visible) => !visible)
  }

  // Create a new board
  const handleNewBoard = (data) => {
    axios
      .post(`${API_URL}/boards`, data)
      .then((response) => {
        const newBoard = {
          ...convertFromAPI(response.data),
          selected: true,
        }

        setBoards((currentBoards) => [
          ...currentBoards.map((board) => ({
            ...board,
            selected: false,
          })),
          newBoard,
        ])

        setSelectedBoardId(newBoard.id)
        setIsNewBoardFormVisible(false)
        setErrorMessage('')
      })
      .catch((error) => {
        console.log(error)
        setErrorMessage(
          error.response?.data?.message ?? 'Could not create board.',
        )
      })
  }

  // Create a new card
  const handleCreateCard = (message) => {
    if (selectedBoardId === null) {
      return
    }

    createCard(selectedBoardId, message)
      .then((response) => {
        const newCard = convertCardFromAPI(response.data)

        setCards((currentCards) => [...currentCards, newCard])
        setErrorMessage('')
      })
      .catch((error) => {
        console.log(error)
        setErrorMessage(
          error.response?.data?.error ?? 'Could not create card.',
        )
      })
  }

  // Add one like to a card
  const handleLike = (cardId) => {
    likeCard(cardId)
      .then((response) => {
        const updatedCard = convertCardFromAPI(response.data)

        setCards((currentCards) =>
          currentCards.map((card) =>
            card.id === cardId ? updatedCard : card,
          ),
        )

        setErrorMessage('')
      })
      .catch((error) => {
        console.log(error)
        setErrorMessage(
          error.response?.data?.error ?? 'Could not like card.',
        )
      })
  }

  // Delete a card
  const handleDelete = (cardId) => {
    deleteCard(cardId)
      .then(() => {
        setCards((currentCards) =>
          currentCards.filter((card) => card.id !== cardId),
        )

        setErrorMessage('')
      })
      .catch((error) => {
        console.log(error)
        setErrorMessage(
          error.response?.data?.error ?? 'Could not delete card.',
        )
      })
  }

  // Sort cards before displaying them
  const sortedCards = sortCards(cards, sortBy)

  return (
    <div id="App" className="inspiration-app">
      <header className="page-header">GET inspired</header>

      <main className="workspace">
        {/* Show an error if an API request fails */}
        {errorMessage && (
          <div role="alert">{errorMessage}</div>
        )}

        <aside className="sidebar" aria-label="Boards">
          <nav className="board-list" aria-label="Your boards">
            <BoardList
              boards={boards}
              onBoardSelected={handleBoardSelected}
            />
          </nav>

          <button
            type="button"
            className="sidebar-plus"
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
            {/* Show the selected board title */}
            <h2>
              {boards.find(
                (board) => board.id === selectedBoardId,
              )?.title ?? 'Select a board'}
            </h2>

            {/* Choose how to sort cards */}
            <SortDropdown
              sortBy={sortBy}
              onSortChange={setSortBy}
            />

            {/* Create a new card */}
            <NewCardForm onSubmit={handleCreateCard} />

            {/* Display cards for the selected board */}
            <CardList
              cards={sortedCards}
              onLike={handleLike}
              onDelete={handleDelete}
            />
          </div>
        </section>
      </main>

      <footer className="page-footer">
        Ada Developers Academy, 2026
      </footer>
    </div>
  )
}

export default App