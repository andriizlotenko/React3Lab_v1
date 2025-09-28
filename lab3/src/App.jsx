import React, { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import ToDoList from "./components/ToDoList.jsx";
import AddToDoForm from "./components/AddToDoForm.jsx";

function App() {
  const [activeTab, setActiveTab] = useState("list");
  const [todos, setTodos] = useState([]);

  return (
    <div className="app-container">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      {activeTab === "add" ? (
        <AddToDoForm
          todos={todos}
          setTodos={setTodos}
          setActiveTab={setActiveTab}
        />
      ) : (
        <ToDoList todos={todos} setTodos={setTodos} />
      )}
    </div>
  );
}

export default App;