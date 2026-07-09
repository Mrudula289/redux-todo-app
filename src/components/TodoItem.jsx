import { useState } from "react";
import { useDispatch } from "react-redux";
import {
  deleteTodo,
  toggleTodo,
  editTodo,
} from "../features/todo/todoSlice";

function TodoItem({ todo }) {
  const dispatch = useDispatch();

  const [editing, setEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(todo.title);

  const saveEdit = () => {
    dispatch(
      editTodo({
        id: todo.id,
        title: newTitle,
      })
    );

    setEditing(false);
  };

  return (
    <li>
      {editing ? (
        <>
          <input
            value={newTitle}
            onChange={(e) =>
              setNewTitle(e.target.value)
            }
          />

          <button onClick={saveEdit}>
            Save
          </button>
        </>
      ) : (
        <>
          <span
            style={{
              textDecoration: todo.completed
                ? "line-through"
                : "none",
            }}
          >
            {todo.title}
          </span>

          <button
            onClick={() =>
              dispatch(toggleTodo(todo.id))
            }
          >
            {todo.completed
              ? "Pending"
              : "Complete"}
          </button>

          <button
            onClick={() => setEditing(true)}
          >
            Edit
          </button>

          <button
            onClick={() =>
              dispatch(deleteTodo(todo.id))
            }
          >
            Delete
          </button>
        </>
      )}
    </li>
  );
}

export default TodoItem;