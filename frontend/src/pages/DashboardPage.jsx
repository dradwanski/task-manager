import { useState } from "react";

const initialTasks = [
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

const emptyForm = {
  title: "",
  description: "",
  status: "todo",
  assignee: "",
};

function DashboardPage() {
  const [tasks, setTasks] = useState(initialTasks);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState(emptyForm);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setFormData(emptyForm);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  const handleAddTask = (event) => {
    event.preventDefault();

    if (!formData.title.trim()) {
      return;
    }

    const newTask = {
      id: Date.now(),
      title: formData.title,
      description: formData.description,
      status: formData.status,
      assignee: formData.assignee || "Nieprzypisane",
    };

    setTasks((currentTasks) => [...currentTasks, newTask]);
    handleCloseModal();
  };

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <h1>Task Manager</h1>
          <p>Tablica zadań dla projektu zespołowego.</p>
        </div>

        <button onClick={handleOpenModal}>Dodaj zadanie</button>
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
                    <p>{task.description || "Brak opisu."}</p>
                    <span>Osoba: {task.assignee}</span>
                  </article>
                ))}
            </div>
          </div>
        ))}
      </section>

      {isModalOpen && (
        <div className="modal-backdrop">
          <section className="modal">
            <div className="modal-header">
              <h2>Dodaj zadanie</h2>
              <button className="secondary-button" onClick={handleCloseModal}>
                Zamknij
              </button>
            </div>

            <form className="form" onSubmit={handleAddTask}>
              <label>
                Tytuł zadania
                <input
                  type="text"
                  name="title"
                  placeholder="np. Przygotować endpoint zadań"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Opis
                <textarea
                  name="description"
                  placeholder="Krótki opis zadania"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                />
              </label>

              <label>
                Status
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="todo">Do zrobienia</option>
                  <option value="in-progress">W toku</option>
                  <option value="done">Zrobione</option>
                </select>
              </label>

              <label>
                Osoba przypisana
                <input
                  type="text"
                  name="assignee"
                  placeholder="np. Daniel"
                  value={formData.assignee}
                  onChange={handleChange}
                />
              </label>

              <button type="submit">Zapisz zadanie</button>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}

export default DashboardPage;
