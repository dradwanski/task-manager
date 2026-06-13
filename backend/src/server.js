import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import { ensureDatabase } from "./utils/database.js";

dotenv.config();
ensureDatabase();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Task Manager API dziala" });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    app: "Task Manager API"
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Nie znaleziono endpointu." });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Wystapil blad serwera." });
});

app.listen(PORT, () => {
  console.log(`Serwer dziala na porcie ${PORT}`);
});
