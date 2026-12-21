import { useRef, useState } from 'react'
import './App.css'

const initialBoards = ['Board 1', 'Board 2', 'Board 3']
const initialCards = [
  { id: 1, title: 'Card', likes: 5, liked: true },
  { id: 2, title: 'Card', likes: 0, liked: false },
  { id: 3, title: 'Card', likes: 1, liked: true },
  { id: 4, title: 'Card', likes: 1, liked: true },
  { id: 5, title: 'Card', likes: 0, liked: false },
  { id: 6, title: 'Card', likes: 0, liked: false },
]

function BoardButton({ name, selected, onClick }) {
  return (
    <button
      className={`board-button${selected ? ' is-selected' : ''}`}
      type="button"
      onClick={onClick}
      aria-pressed={selected}
    >
      {name}
    </button>
  )
}

function InspirationCard({ card, onDelete, onToggleLike }) {
  return (
    <article className="inspiration-card">
      <button
        className="delete-card"
        type="button"
        aria-label={`Delete ${card.title}`}
        onClick={() => onDelete(card.id)}
      >
        ×
      </button>
      <span className="card-title">{card.title}</span>
      <button
        className={`like-button${card.liked ? ' is-liked' : ''}`}
        type="button"
        aria-label={card.liked ? 'Unlike card' : 'Like card'}
        aria-pressed={card.liked}
        onClick={() => onToggleLike(card.id)}
      >
        {card.likes > 0 && <span className="like-count">{card.likes}</span>}
        <span aria-hidden="true">{card.liked ? '♥' : '♡'}</span>
      </button>
    </article>
  )
}

function App() {
  const [boards, setBoards] = useState(initialBoards)
  const [selectedBoard, setSelectedBoard] = useState(initialBoards[0])
  const [cards, setCards] = useState(initialCards)
  const [showGuides, setShowGuides] = useState(false)
  const [boardTitle, setBoardTitle] = useState('')
  const [boardOwner, setBoardOwner] = useState('')
  const [message, setMessage] = useState('')
  const messageInput = useRef(null)

  function createBoard(event) {
    event.preventDefault()
    const title = boardTitle.trim()
    if (!title) return

    setBoards((currentBoards) => [...currentBoards, title])
    setSelectedBoard(title)
    setBoardTitle('')
    setBoardOwner('')
  }

  function createCard(event) {
    event.preventDefault()
    const title = message.trim()
    if (!title) return

    setCards((currentCards) => [
      ...currentCards,
      { id: Date.now(), title, likes: 0, liked: false },
    ])
    setMessage('')
  }

  function toggleLike(id) {
    setCards((currentCards) =>
      currentCards.map((card) =>
        card.id === id
          ? {
              ...card,
              liked: !card.liked,
              likes: card.likes + (card.liked ? -1 : 1),
            }
          : card,
      ),
    )
  }

  return (
    <div className={`inspiration-app${showGuides ? ' show-guides' : ''}`}>
      <header className="page-header">Inspiration board</header>

      <main className="workspace">
        <aside className="sidebar" aria-label="Boards">
          <nav className="board-list" aria-label="Your boards">
            {boards.map((board) => (
              <BoardButton
                key={board}
                name={board}
                selected={board === selectedBoard}
                onClick={() => setSelectedBoard(board)}
              />
            ))}
          </nav>

          <span className="sidebar-plus" aria-hidden="true">
            +
          </span>
          <span className="down-arrow" aria-hidden="true">
            ↓
          </span>

          <form className="create-board-form guide-target" onSubmit={createBoard}>
            <label>
              <span className="sr-only">Board title</span>
              <input
                value={boardTitle}
                onChange={(event) => setBoardTitle(event.target.value)}
                placeholder="Title"
              />
            </label>
            <label>
              <span className="sr-only">Board owner</span>
              <input
                value={boardOwner}
                onChange={(event) => setBoardOwner(event.target.value)}
                placeholder="Owner"
              />
            </label>
            <button className="small-action" type="submit">
              Create
            </button>
          </form>
        </aside>

        <section className="board-content" aria-label={`${selectedBoard} content`}>
          <div className="board-toolbar">
            <button className="toolbar-action" type="button">
              Add board background
            </button>
            <div className="background-picker">
              <span className="picker-arrow" aria-hidden="true">
                ➜
              </span>
              <label className="toolbar-action file-picker">
                Select file popup
                <input type="file" accept="image/*" aria-label="Select board background" />
              </label>
            </div>
            <button
              className="guide-toggle"
              type="button"
              aria-label={showGuides ? 'Hide dotted guides' : 'Show dotted guides'}
              aria-pressed={showGuides}
              onClick={() => setShowGuides((visible) => !visible)}
            >
              →
            </button>
          </div>

          <div className="card-grid">
            {cards.map((card) => (
              <InspirationCard
                key={card.id}
                card={card}
                onDelete={(id) =>
                  setCards((currentCards) =>
                    currentCards.filter((currentCard) => currentCard.id !== id),
                  )
                }
                onToggleLike={toggleLike}
              />
            ))}

            <button
              className="add-card-tile guide-target"
              type="button"
              aria-label="Add a card"
              onClick={() => messageInput.current?.focus()}
            >
              +
            </button>

            <form className="create-card-form guide-target" onSubmit={createCard}>
              <label>
                <span className="sr-only">Card message</span>
                <textarea
                  ref={messageInput}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Message"
                  rows="2"
                />
              </label>
              <button className="small-action" type="submit">
                Create
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="page-footer">Ada Developers Academy, 2026</footer>
    </div>
  )
}

export default App
