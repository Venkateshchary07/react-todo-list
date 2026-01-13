import { useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const AddTodo = (e) => {
      if (e.key === "Enter" && inputValue.trim() !== "") {
        setTodos([...todos, inputValue]);
        setInputValue("");
      }
  };

  return (
    <div className="container">
      <h1>My Todo List</h1>
     
      <div className="list-container">
            {todos.map((todo, index) => (
              <div key={index} className="todo-item">
                <input type="checkbox" />
                <span>{todo}</span>
              </div>
            ))}
            
        <input
          type="text"
          id="todo-input"
          placeholder="Add a new todo"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)} 
          onKeyDown={AddTodo}
        />
      </div>
    </div>
  );
}

export default App;
