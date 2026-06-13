import { useEffect, useState } from "react";

const emptyForm = {
  title: "",
  description: "",
  status: "todo",
  assignee: ""
};

function TaskModal({ mode, task, onClose, onSubmit }) {
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title || "",
        description: task.description || "",
        status: task.status || "todo",
        assignee: task.assignee || ""
      });
    } else {
      setFormData(emptyForm);
    }
  }, [task]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    await onSubmit({
      title: formData.title,
      description: formData.description,
      status: formData.status,
      assignee: formData.assignee
    });
  };

  return (
    <div className="modal-backdrop">
      <section className="modal">
        <div className="modal-header">
          <h2>{mode === "edit" ? "Edytuj zadanie" : "Dodaj zadanie"}</h2>
          <button className="secondary-button" onClick={onClose}>
            Zamknij
          </button>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <label>
            Tytul zadania
            <input
              type="text"
              name="title"
              placeholder="np. Przygotowac endpoint zadan"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Opis
            <textarea
              name="description"
              placeholder="Krotki opis zadania"
              value={formData.description}
              onChange={handleChange}
              rows="4"
            />
          </label>

          <label>
            Status
            <select name="status" value={formData.status} onChange={handleChange}>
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

          <button type="submit">
            {mode === "edit" ? "Zapisz zmiany" : "Zapisz zadanie"}
          </button>
        </form>
      </section>
    </div>
  );
}

export default TaskModal;
