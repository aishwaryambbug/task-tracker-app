export default function Header({ darkMode, toggleTheme, completedCount }) {
  return (
    <header className="header">
      <h1>Smart Task Tracker</h1>
      <p>{completedCount} tasks completed</p>
      <button onClick={toggleTheme}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </header>
  );
}
