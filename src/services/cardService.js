import axios from 'axios';

// Set the backend URL
const API_URL = import.meta.env.VITE_APP_BACKEND_URL;

// Send a request to increase the card's likes
export function likeCard(cardId) {
  return axios.patch(`${API_URL}/cards/${cardId}/like`);
}

// Get all cards for a selected board
export function getCards(boardId) {
  return axios
    .get(`${API_URL}/boards/${boardId}/cards`)
    .then(({ data }) => data.map(convertFromAPI));
}

// Create a new card
export function createCard(boardId, message) {
  return axios
    .post(`${API_URL}/boards/${boardId}/cards`, { message })
    .then(({ data }) => convertFromAPI(data));
}

// Delete a card
export function deleteCard(cardId) {
  return axios.delete(`${API_URL}/cards/${cardId}`);
}

// Convert the backend card data to frontend format
const convertFromAPI = (apiCard) => {
  const newCard = {
    ...apiCard,
    id: apiCard.card_id,
  };
  return newCard;
};
