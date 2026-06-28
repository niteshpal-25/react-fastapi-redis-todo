import axios from "axios";

const API_URL =
  "http://localhost:8000";

export const getTodos = () =>
  axios.get(`${API_URL}/todos`);

export const addTodo = (data) =>
  axios.post(
    `${API_URL}/todos`,
    data
  );