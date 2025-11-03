const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'data', 'recipes.db');
const db = new Database(dbPath);

// Enable JSON support
db.pragma('foreign_keys = ON');

// Create simplified table with nutrients as JSON
// Only create tables if they don't exist (don't drop existing data)
db.exec(`
  CREATE TABLE IF NOT EXISTS recipes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cuisine VARCHAR(255),
    title VARCHAR(255) NOT NULL,
    rating REAL,
    prep_time INTEGER,
    cook_time INTEGER,
    total_time INTEGER,
    description TEXT,
    nutrients TEXT,
    serves VARCHAR(255)
  );

  CREATE INDEX IF NOT EXISTS idx_recipes_cuisine ON recipes(cuisine);
  CREATE INDEX IF NOT EXISTS idx_recipes_title ON recipes(title);
  CREATE INDEX IF NOT EXISTS idx_recipes_rating ON recipes(rating);
  CREATE INDEX IF NOT EXISTS idx_recipes_total_time ON recipes(total_time);
`);

module.exports = db;

