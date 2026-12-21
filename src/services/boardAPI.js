import axios from 'axios';

const API_URL = import.meta.env.VITE_APP_BACKEND_URL;

const createBoard = (data) => {
  return axios.post(API_URL, { title: '', ...data }).then((result) => {
    return convertFromAPI(result.data);
  });
};

export default createBoard;

export function createCard(boardId, message) {
  return axios.post(`${API_URL}/boards/${boardId}/cards`, {
    message,
  });
}
