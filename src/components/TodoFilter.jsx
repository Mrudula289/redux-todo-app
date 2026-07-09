import { useDispatch } from "react-redux";
import { setFilter } from "../features/todo/todoSlice";

function TodoFilter() {
  const dispatch = useDispatch();

  return (
    <div>
      <button onClick={() => dispatch(setFilter("All"))}>
        All
      </button>

      <button onClick={() => dispatch(setFilter("Completed"))}>
        Completed
      </button>

      <button onClick={() => dispatch(setFilter("Pending"))}>
        Pending
      </button>
    </div>
  );
}

export default TodoFilter;