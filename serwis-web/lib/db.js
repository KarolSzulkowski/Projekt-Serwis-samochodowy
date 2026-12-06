import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

const folderBazy = path.join(process.cwd(), "data");
fs.mkdirSync(folderBazy, { recursive: true });

const sciezkaBazy = path.join(folderBazy, "serwis.db");
const globalnaBaza = globalThis;

const db = globalnaBaza.sqlite ?? new Database(sciezkaBazy);

db.exec(`
  CREATE TABLE IF NOT EXISTS wpisy (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nazwa TEXT NOT NULL,
    data TEXT NOT NULL,
    przebieg INTEGER NOT NULL,
    koszt REAL NOT NULL,
    opis TEXT NOT NULL DEFAULT ''
  )
`);

if (process.env.NODE_ENV !== "production") {
  globalnaBaza.sqlite = db;
}

export default db;