import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import TaskModal from "../components/TaskModal.jsx";
import api from "../api/apiClient.js";
import { getUser, logout } from "../utils/auth.js";

const columns = [
  {
    key: "todo",
    title: "Do zrobienia"
  },
  {
    key: "in-progress",
    title: "W toku"
  },
  {
    key: "done",
    title: "Zrobione"
  }
];

function DashboardPage() {
  const navigate = useNavigate();
  const user = getUser();

  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const [modalMode, setModalMode] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);

  const [filters, setFilters] = useState({
    search: "",
    status: "all",
    assignee: ""
  });

  const loadTasks = async () => {
    setIsLoading(true);
    setError("");

    try {
      const response = await api.get("/tasks");
      setTasks(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Nie udalo sie pobrac zadan.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const searchValue = filters.search.toLowerCase();
      const assigneeValue = filters.assignee.toLowerCase();

      const matchesSearch =
        task.title.toLowerCase().includes(searchValue) ||
        task.description.toLowerCase().includes(searchValue);

      const matchesStatus =
        filters.status === "all" || task.status === filters.status;

      const matchesAssignee =
        !assigneeValue || task.assignee.toLowerCase().includes(assigneeValue);

      return matchesSearch && matchesStatus && matchesAssignee;
    });
  }, [tasks, filters]);

  const handleFilterChange = (event) => {
    const { name, value } = event.target;

    setFilters((currentFilters) => ({
      ...currentFilters,
      [name]: value
    }));
  };

  const handleOpenCreateModal = () => {
    setSelectedTask(null);
    setModalMode("create");
  };

  const handleOpenEditModal = (task) => {
    setSelectedTask(task);
    setModalMode("edit");
  };

  const handleCloseModal = () => {
    setSelectedTask(null);
    setModalMode(null);
  };

  const handleCreateTask = async (payload) => {
    try {
      const response = await api.post("/tasks", payload);
      setTasks((currentTasks) => [...currentTasks, response.data]);
      handleCloseModal();
    } catch (err) {
      setError(err.response?.data?.message || "Nie udalo sie dodac zadania.");
    }
  };

  const handleUpdateTask = async (payload) => {
    try {
      const response = await api.put(`/tasks/${selectedTask.id}`, payload);

      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === selectedTask.id ? response.data : task
        )
      );

      handleCloseModal();
    } catch (err) {
      setError(err.response?.data?.message || "Nie udalo sie edytowac zadania.");
    }
  };

  const handleStatusChange = async (task, newStatus) => {
    try {
      const response = await api.put(`/tasks/${task.id}`, {
        ...task,
        status: newStatus
      });

      setTasks((currentTasks) =>
        currentTasks.map((item) =>
          item.id === task.id ? response.data : item
        )
      );
    } catch (err) {
      setError(err.response?.data?.message || "Nie udalo sie zmienic statusu.");
    }
  };

  const handleDeleteTask = async (taskId) => {
    const isConfirmed = window.confirm("Czy na pewno chcesz usunac to zadanie?");

    if (!isConfirmed) {
      return;
    }

    try {
      await api.delete(`/tasks/${taskId}`);
      setTasks((currentTasks) =>
        currentTasks.filter((task) => task.id !== taskId)
      );
    } catch (err) {
      setError(err.response?.data?.message || "Nie udalo sie usunac zadania.");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <h1>Task Manager</h1>
          <p>
            Zalogowano jako: <strong>{user?.name || "Uzytkownik"}</strong>
          </p>
        </div>

        <div className="header-actions">
          <button onClick={handleOpenCreateModal}>Dodaj zadanie</button>
          <button className="secondary-button" onClick={handleLogout}>
            Wyloguj
          </button>
        </div>
      </header>

      <section className="filters">
        <input
          type="text"
          name="search"
          placeholder="Szukaj po tytule lub opisie"
          value={filters.search}
          onChange={handleFilterChange}
        />

        <select name="status" value={filters.status} onChange={handleFilterChange}>
          <option value="all">Wszystkie statusy</option>
          <option value="todo">Do zrobienia</option>
          <option value="in-progress">W toku</option>
          <option value="done">Zrobione</option>
        </select>

        <input
          type="text"
          name="assignee"
          placeholder="Filtruj po osobie"
          value={filters.assignee}
          onChange={handleFilterChange}
        />
      </section>

      {error && <div className="alert error">{error}</div>}

      {isLoading ? (
        <p>Ladowanie zadan...</p>
      ) : (
        <section className="board">
          {columns.map((column) => {
            const columnTasks = filteredTasks.filter(
              (task) => task.status === column.key
            );

            return (
              <div className="board-column" key={column.key}>
                <h2>
                  {column.title} <span>{columnTasks.length}</span>
                </h2>

                <div className="task-list">
                  {columnTasks.length === 0 && (
                    <p className="empty-column">Brak zadan.</p>
                  )}

                  {columnTasks.map((task) => (
                    <article className="task-card" key={task.id}>
                      <h3>{task.title}</h3>
                      <p>{task.description || "Brak opisu."}</p>

                      <div className="task-meta">
                        <span>Osoba: {task.assignee}</span>

                        <select
                          value={task.status}
                          onChange={(event) =>
                            handleStatusChange(task, event.target.value)
                          }
                        >
                          <option value="todo">Do zrobienia</option>
                          <option value="in-progress">W toku</option>
                          <option value="done">Zrobione</option>
                        </select>
                      </div>

                      <div className="task-actions">
                        <button
                          className="secondary-button"
                          onClick={() => handleOpenEditModal(task)}
                        >
                          Edytuj
                        </button>

                        <button
                          className="danger-button"
                          onClick={() => handleDeleteTask(task.id)}
                        >
                          Usun
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </section>
      )}

      {modalMode && (
        <TaskModal
          mode={modalMode}
          task={selectedTask}
          onClose={handleCloseModal}
          onSubmit={modalMode === "edit" ? handleUpdateTask : handleCreateTask}
        />
      )}
    </main>
  );
}

export default DashboardPage;
