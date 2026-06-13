import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import { dirname } from "path";
import { fileURLToPath } from "url";

const dbPath = fileURLToPath(new URL("../data/db.json", import.meta.url));
const dbDirectory = dirname(dbPath);

const initialData = {
  users: [],
  tasks: []
};

export function ensureDatabase() {
  if (!existsSync(dbDirectory)) {
    mkdirSync(dbDirectory, { recursive: true });
  }

  if (!existsSync(dbPath)) {
    writeFileSync(dbPath, JSON.stringify(initialData, null, 2), "utf-8");
  }
}

export function readDb() {
  ensureDatabase();

  try {
    const rawData = readFileSync(dbPath, "utf-8");
    return JSON.parse(rawData);
  } catch {
    writeDb(initialData);
    return initialData;
  }
}

export function writeDb(data) {
  ensureDatabase();
  writeFileSync(dbPath, JSON.stringify(data, null, 2), "utf-8");
}
