import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";

function AddTodo() {
  const [text, setText] = useState("");

  const dispatch = useDispatch();

  const handleSubmit = () => {
    if (text.trim() === "") return;

    dispatch(addTodo(text));

    setText("");
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter Todo"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={handleSubmit}>
        Add
      </button>
    </div>
  );
}

export default AddTodo;