export default function TaskItem({ task, onToggle }) {
  return (
    <li
      className={`task-item ${task.completed ? "completed" : ""}`}
      onClick={() => onToggle(task.id)}
    >
      {task.text}
    </li>
  );
}
