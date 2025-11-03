# Database Schema

## Overview

The recipe database uses a simplified schema with a single table storing all recipe information. Nutritional data is stored as JSON in a TEXT field.

## Table: recipes

```sql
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
```

## Field Descriptions

- **id** (INTEGER PRIMARY KEY AUTOINCREMENT): Unique identifier for each recipe
- **cuisine** (VARCHAR(255)): Type of cuisine (e.g., "Southern Recipes")
- **title** (VARCHAR(255) NOT NULL): Recipe title
- **rating** (REAL): Recipe rating (floating point number, NULL if NaN/invalid)
- **prep_time** (INTEGER): Preparation time in minutes (NULL if NaN/invalid)
- **cook_time** (INTEGER): Cooking time in minutes (NULL if NaN/invalid)
- **total_time** (INTEGER): Total time in minutes (NULL if NaN/invalid)
- **description** (TEXT): Recipe description
- **nutrients** (TEXT): Nutritional information stored as JSON string
- **serves** (VARCHAR(255)): Number of servings (e.g., "8 servings")

## Indexes

```sql
CREATE INDEX IF NOT EXISTS idx_recipes_cuisine ON recipes(cuisine);
CREATE INDEX IF NOT EXISTS idx_recipes_title ON recipes(title);
CREATE INDEX IF NOT EXISTS idx_recipes_rating ON recipes(rating);
CREATE INDEX IF NOT EXISTS idx_recipes_total_time ON recipes(total_time);
```

## Nutrients JSON Format

The `nutrients` field stores JSON with the following structure:

```json
{
  "calories": "389 kcal",
  "carbohydrateContent": "48 g",
  "cholesterolContent": "78 mg",
  "fiberContent": "3 g",
  "proteinContent": "5 g",
  "saturatedFatContent": "10 g",
  "sodiumContent": "254 mg",
  "sugarContent": "28 g",
  "fatContent": "21 g",
  "unsaturatedFatContent": "0 g"
}
```

## NaN Handling

When inserting data, any NaN or invalid numeric values for `rating`, `prep_time`, `cook_time`, or `total_time` are automatically converted to NULL before storing in the database.

## Database Setup Script

The database is automatically created and initialized when the application starts. The setup script is located in `config/database.js`.

To manually set up the database, run:
```bash
node -e "require('./config/database')"
```

This will create the database file at `data/recipes.db` if it doesn't exist.

## Seeding Data

To populate the database with recipe data from a JSON file:

```bash
npm run seed <path-to-recipes.json>
```

Example:
```bash
npm run seed recipes.json
```

The seed script will:
1. Parse the JSON file
2. Handle NaN values (convert to NULL)
3. Store nutrients as JSON
4. Insert all recipes into the database

