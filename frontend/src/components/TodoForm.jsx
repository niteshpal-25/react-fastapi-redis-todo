import { useState } from "react";

function TodoForm({ onAdd }) {

  const [title, setTitle] =
    useState("");

  const submit = () => {

    if (!title) return;

    onAdd(title);

    setTitle("");
  };

  return (
    <>
      <input
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <button onClick={submit}>
        Add Todo
      </button>
    </>
  );
}

export default TodoForm;