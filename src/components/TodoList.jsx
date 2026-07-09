import { useSelector } from "react-redux";
import TodoItem from "./TodoItem";

function TodoList() {
  const { todos, filter } = useSelector(
    (state) => state.todos
  );

  const filteredTodos = todos.filter((todo) => {
    if (filter === "Completed") return todo.completed;

    if (filter === "Pending") return !todo.completed;

    return true;
  });

  return (
    <ul>
      {filteredTodos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
        />
      ))}
    </ul>
  );
}

export default TodoList;