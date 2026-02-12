import { useState } from "react";

export default function TaskInput({ onAdd }) {
  const [taskText, setTaskText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!taskText.trim()) return;

    onAdd(taskText);
    setTaskText("");
  };

  return (
    <form onSubmit={handleSubmit} className="task-input">
      <input
        type="text"
        placeholder="Enter new task..."
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
      />
      <button>Add</button>
    </form>
  );
}
