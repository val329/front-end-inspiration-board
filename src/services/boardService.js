import axios from 'axios';

const API_URL = import.meta.env.VITE_APP_BACKEND_URL;

export function getBoards() {
  return axios
    .get(`${API_URL}/boards`)
    .then(({ data }) => data.map(convertFromAPI));
}

export function createBoard(data) {
  return axios
    .post(`${API_URL}/boards`, { description: '', ...data })
    .then(({ data: apiBoard }) => convertFromAPI(apiBoard));
}

const convertFromAPI = (apiBoard) => {
  const newBoard = {
    ...apiBoard,
    id: apiBoard.board_id ? apiBoard.board_id : null,
    title: apiBoard.title ? apiBoard.title : 'Unknown',
    owner: apiBoard.owner ? apiBoard.owner : 'Unknown',
  };
  return newBoard;
};

export default createBoard;
