import { useState, useEffect } from "react";
import TaskInput from "./components/Task/TaskInput";
import TaskList from "./components/Task/TaskList";
import Header from "./components/Task/Layout/Header";
import useDarkMode from "./components/Task/hooks/useDarkMode";
import "./index.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [darkMode, toggleTheme] = useDarkMode();

  const addTask = (text) => {
    setTasks((prev) => [
      ...prev,
      { id: Date.now(), text, completed: false },
    ]);
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const completedCount = tasks.filter((t) => t.completed).length;

  useEffect(() => {
    console.log("Tasks updated:", tasks);
  }, [tasks]);

  return (
    <div className="app">
      <Header
        darkMode={darkMode}
        toggleTheme={toggleTheme}
        completedCount={completedCount}
      />
      <TaskInput onAdd={addTask} />
      <TaskList tasks={tasks} onToggle={toggleTask} />
    </div>
  );
}

export default App;
