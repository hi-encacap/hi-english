import "server-only";

import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { DatabaseSync } from "node:sqlite";

let database: DatabaseSync | undefined;

function openLibrary() {
  if (database) return database;

  const path = process.env.HI_ENGLISH_DB_PATH || "data/library.sqlite";
  mkdirSync(dirname(path), { recursive: true });
  const connection = new DatabaseSync(path);
  try {
    connection.exec(`
      PRAGMA busy_timeout = 5000;
      CREATE TABLE IF NOT EXISTS articles (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        body TEXT NOT NULL
      ) STRICT;
    `);
  } catch (error) {
    connection.close();
    throw error;
  }
  database = connection;
  return connection;
}

export function listArticles() {
  return openLibrary()
    .prepare("SELECT id, title FROM articles ORDER BY rowid DESC")
    .all()
    .map((row) => ({ id: String(row.id), title: String(row.title) }));
}

export function getArticle(id: string) {
  const row = openLibrary()
    .prepare("SELECT title, body FROM articles WHERE id = ?")
    .get(id);
  if (!row) return undefined;
  return { title: String(row.title), body: String(row.body) };
}

export function saveArticle(title: string, body: string) {
  const id = randomUUID();
  openLibrary()
    .prepare("INSERT INTO articles (id, title, body) VALUES (?, ?, ?)")
    .run(id, title, body);
  return id;
}
