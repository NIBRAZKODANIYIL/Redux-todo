import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deletetodo, edittodo, addtodo } from "./redux/todoslice";

export default function App() {
  const [input, setInput] = useState("");
  const [edit, setEdit] = useState(null);
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();
  return (
    <div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        onClick={() => {
          if (input == "") return;

          if (edit !== null) {
            dispatch(edittodo({ index: edit, newValue: input }));
            setEdit(null);
          } else {
            dispatch(addtodo(input));
          }
          setInput("");
        }}
      >
        {edit !== null ? "update" : "Add"}
      </button>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}
            <button
              onClick={() => {
                setInput(todo);
                setEdit(index);
              }}
            >
              edit
            </button>
            <button onClick={() => dispatch(deletetodo(index))}>delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
