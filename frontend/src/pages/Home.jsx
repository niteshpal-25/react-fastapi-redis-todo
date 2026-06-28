import { useEffect, useState } from "react";

import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";

import {
  getTodos,
  addTodo
} from "../api/todoApi";

function Home() {

  const [todos, setTodos] =
    useState([]);

  const loadTodos = async () => {

    const response =
      await getTodos();

    setTodos(response.data);
  };

  const createTodo = async (
    title
  ) => {

    await addTodo({
      title
    });

    loadTodos();
  };

  useEffect(() => {
    loadTodos();
  }, []);

  return (
    <div>

      <h1>
        Todo App with Redis
      </h1>

      <TodoForm
        onAdd={createTodo}
      />

      <TodoList
        todos={todos}
      />

    </div>
  );
}

export default Home;