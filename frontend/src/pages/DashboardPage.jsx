const tasks = [
  {
    id: 1,
    title: "Przygotować strukturę projektu",
    description: "Frontend React oraz backend Express.",
    status: "todo",
    assignee: "Paweł",
  },
  {
    id: 2,
    title: "Zaprojektować ekran logowania",
    description: "Widok login/register.",
    status: "in-progress",
    assignee: "Kamil",
  },
  {
    id: 3,
    title: "Opisać zadania w Jira",
    description: "Uzupełnić opisy i kryteria akceptacji.",
    status: "done",
    assignee: "Daniel",
  },
];

const columns = [
  {
    key: "todo",
    title: "Do zrobienia",
  },
  {
    key: "in-progress",
    title: "W toku",
  },
  {
    key: "done",
    title: "Zrobione",
  },
];

function DashboardPage() {
  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <h1>Task Manager</h1>
          <p>Tablica zadań dla projektu zespołowego.</p>
        </div>

        <button>Dodaj zadanie</button>
      </header>

      <section className="board">
        {columns.map((column) => (
          <div className="board-column" key={column.key}>
            <h2>{column.title}</h2>

            <div className="task-list">
              {tasks
                .filter((task) => task.status === column.key)
                .map((task) => (
                  <article className="task-card" key={task.id}>
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>
                    <span>Osoba: {task.assignee}</span>
                  </article>
                ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}

export default DashboardPage;
