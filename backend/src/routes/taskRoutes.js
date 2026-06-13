import { Router } from "express";
import { randomUUID } from "crypto";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { readDb, writeDb } from "../utils/database.js";

const router = Router();

const allowedStatuses = ["todo", "in-progress", "done"];

router.get("/", authMiddleware, (req, res) => {
  const db = readDb();
  return res.json(db.tasks);
});

router.post("/", authMiddleware, (req, res) => {
  const { title, description, status, assignee } = req.body;

  if (!title?.trim()) {
    return res.status(400).json({ message: "Tytul zadania jest wymagany." });
  }

  const taskStatus = allowedStatuses.includes(status) ? status : "todo";

  const newTask = {
    id: randomUUID(),
    title: title.trim(),
    description: description?.trim() || "",
    status: taskStatus,
    assignee: assignee?.trim() || "Nieprzypisane",
    createdBy: req.user.id,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  const db = readDb();
  db.tasks.push(newTask);
  writeDb(db);

  return res.status(201).json(newTask);
});

router.put("/:id", authMiddleware, (req, res) => {
  const { id } = req.params;
  const { title, description, status, assignee } = req.body;

  const db = readDb();
  const taskIndex = db.tasks.findIndex((task) => task.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ message: "Nie znaleziono zadania." });
  }

  const currentTask = db.tasks[taskIndex];

  const updatedTask = {
    ...currentTask,
    title: title !== undefined ? title.trim() : currentTask.title,
    description: description !== undefined ? description.trim() : currentTask.description,
    status: allowedStatuses.includes(status) ? status : currentTask.status,
    assignee: assignee !== undefined && assignee.trim() ? assignee.trim() : currentTask.assignee,
    updatedAt: new Date().toISOString()
  };

  if (!updatedTask.title) {
    return res.status(400).json({ message: "Tytul zadania nie moze byc pusty." });
  }

  db.tasks[taskIndex] = updatedTask;
  writeDb(db);

  return res.json(updatedTask);
});

router.delete("/:id", authMiddleware, (req, res) => {
  const { id } = req.params;

  const db = readDb();
  const taskExists = db.tasks.some((task) => task.id === id);

  if (!taskExists) {
    return res.status(404).json({ message: "Nie znaleziono zadania." });
  }

  db.tasks = db.tasks.filter((task) => task.id !== id);
  writeDb(db);

  return res.json({ message: "Zadanie zostalo usuniete." });
});

export default router;
