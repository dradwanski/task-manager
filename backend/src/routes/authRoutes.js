import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { randomUUID } from "crypto";
import { readDb, writeDb } from "../utils/database.js";

const router = Router();

function createToken(user) {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      name: user.name
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d"
    }
  );
}

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email
  };
}

router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name?.trim() || !email?.trim() || !password?.trim()) {
    return res.status(400).json({ message: "Uzupelnij wszystkie pola." });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: "Haslo musi miec minimum 6 znakow." });
  }

  const db = readDb();
  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = db.users.find((user) => user.email === normalizedEmail);

  if (existingUser) {
    return res.status(409).json({ message: "Uzytkownik z takim emailem juz istnieje." });
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = {
    id: randomUUID(),
    name: name.trim(),
    email: normalizedEmail,
    passwordHash,
    createdAt: new Date().toISOString()
  };

  db.users.push(user);
  writeDb(db);

  const token = createToken(user);

  return res.status(201).json({
    message: "Konto zostalo utworzone.",
    token,
    user: publicUser(user)
  });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email?.trim() || !password?.trim()) {
    return res.status(400).json({ message: "Podaj email i haslo." });
  }

  const db = readDb();
  const normalizedEmail = email.trim().toLowerCase();

  const user = db.users.find((item) => item.email === normalizedEmail);

  if (!user) {
    return res.status(401).json({ message: "Niepoprawny email lub haslo." });
  }

  const isPasswordCorrect = await bcrypt.compare(password, user.passwordHash);

  if (!isPasswordCorrect) {
    return res.status(401).json({ message: "Niepoprawny email lub haslo." });
  }

  const token = createToken(user);

  return res.json({
    message: "Zalogowano poprawnie.",
    token,
    user: publicUser(user)
  });
});

export default router;
