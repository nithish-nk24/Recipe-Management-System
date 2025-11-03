const db = require('../config/database');

class RecipeService {
  // Get all recipes with pagination - always sorted by rating DESC
  static getAllRecipes(offset, limit) {
    // Get total count
    const countStmt = db.prepare('SELECT COUNT(*) as total FROM recipes');
    const total = countStmt.get().total;

    // Get recipes sorted by rating DESC (NULLs go last by default in DESC order)
    const recipesStmt = db.prepare(`
      SELECT * FROM recipes
      ORDER BY rating DESC, id ASC
      LIMIT ? OFFSET ?
    `);
    const recipes = recipesStmt.all(limit, offset);

    // Parse nutrients JSON and format response
    const formattedRecipes = recipes.map(recipe => this.formatRecipe(recipe));

    return {
      recipes: formattedRecipes,
      total
    };
  }

  // Search recipes with filters
  static searchRecipes(filters, offset, limit) {
    let whereConditions = [];
    let params = [];

    // Title filter (partial match)
    if (filters.title) {
      whereConditions.push('title LIKE ?');
      params.push(`%${filters.title}%`);
    }

    // Cuisine filter
    if (filters.cuisine) {
      whereConditions.push('cuisine = ?');
      params.push(filters.cuisine);
    }

    // Rating filters (greater than, less than, or equal to)
    if (filters.rating !== null && filters.rating !== undefined) {
      const ratingOp = filters.ratingOp || '='; // '=', '>', '<', '>=', '<='
      whereConditions.push(`rating ${ratingOp} ?`);
      params.push(filters.rating);
    }

    // Total time filters (greater than, less than, or equal to)
    if (filters.total_time !== null && filters.total_time !== undefined) {
      const timeOp = filters.total_timeOp || '='; // '=', '>', '<', '>=', '<='
      whereConditions.push(`total_time ${timeOp} ?`);
      params.push(filters.total_time);
    }

    // Calories filter - parse numeric value from JSON string like "389 kcal"
    if (filters.calories !== null && filters.calories !== undefined) {
      const caloriesOp = filters.caloriesOp || '='; // '=', '>', '<', '>=', '<='
      // Extract numeric value from calories string using SQLite JSON functions
      // Format: "389 kcal" -> extract "389" and convert to number
      // Handle NULL nutrients gracefully
      const caloriesValue = `CAST(
        CASE 
          WHEN nutrients IS NOT NULL AND JSON_EXTRACT(nutrients, '$.calories') IS NOT NULL
          THEN
            CASE 
              WHEN INSTR(JSON_EXTRACT(nutrients, '$.calories'), ' ') > 0 
              THEN SUBSTR(JSON_EXTRACT(nutrients, '$.calories'), 1, INSTR(JSON_EXTRACT(nutrients, '$.calories'), ' ') - 1)
              ELSE JSON_EXTRACT(nutrients, '$.calories')
            END
          ELSE NULL
        END AS REAL
      )`;
      whereConditions.push(`${caloriesValue} ${caloriesOp} ?`);
      params.push(filters.calories);
    }

    const whereClause = whereConditions.length > 0 
      ? 'WHERE ' + whereConditions.join(' AND ')
      : '';

    // Get total count
    const countQuery = `SELECT COUNT(*) as total FROM recipes ${whereClause}`;
    const countStmt = db.prepare(countQuery);
    const total = countStmt.get(...params).total;
    
    // Get recipes (sorted by rating DESC)
    const searchQuery = `
      SELECT * FROM recipes
      ${whereClause}
      ORDER BY rating DESC, id ASC
      LIMIT ? OFFSET ?
    `;
    
    params.push(limit, offset);
    const recipesStmt = db.prepare(searchQuery);
    const recipes = recipesStmt.all(...params);
    
    // Parse nutrients JSON and format response
    const formattedRecipes = recipes.map(recipe => this.formatRecipe(recipe));
    
    return {
      recipes: formattedRecipes,
      total
    };
  }

  // Get recipe by ID
  static getRecipeById(id) {
    const recipeStmt = db.prepare('SELECT * FROM recipes WHERE id = ?');
    const recipe = recipeStmt.get(id);
    
    if (!recipe) {
      return null;
    }
    
    return this.formatRecipe(recipe);
  }

  // Format recipe response - parse nutrients JSON
  static formatRecipe(recipe) {
    let nutrients = null;
    if (recipe.nutrients) {
      try {
        nutrients = JSON.parse(recipe.nutrients);
      } catch (error) {
        console.error(`Error parsing nutrients for recipe ${recipe.id}:`, error);
      }
    }

    return {
      id: recipe.id,
      title: recipe.title,
      cuisine: recipe.cuisine,
      rating: recipe.rating,
      prep_time: recipe.prep_time,
      cook_time: recipe.cook_time,
      total_time: recipe.total_time,
      description: recipe.description,
      nutrients: nutrients,
      serves: recipe.serves
    };
  }
}

module.exports = RecipeService;

