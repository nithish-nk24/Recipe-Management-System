const fs = require('fs');
const path = require('path');
const db = require('../config/database');
const { safeParseNumber, safeParseInt } = require('../utils/numberUtils');

function seedDatabase(jsonFilePath) {
  console.log('Starting database seed...');

  // Read and parse JSON file
  const filePath = path.resolve(jsonFilePath);
  
  if (!fs.existsSync(filePath)) {
    console.error(`Error: File not found at ${filePath}`);
    console.error('Please provide the path to your recipes JSON file.');
    console.error('Usage: node scripts/seedDatabase.js <path-to-recipes.json>');
    process.exit(1);
  }

  const fileContent = fs.readFileSync(filePath, 'utf8');
  let recipes;

  try {
    recipes = JSON.parse(fileContent);
  } catch (error) {
    console.error('Error parsing JSON file:', error.message);
    process.exit(1);
  }

  // Ensure recipes is an array
  if (!Array.isArray(recipes)) {
    recipes = [recipes];
  }

  console.log(`Found ${recipes.length} recipes to import`);

  // Prepare statement for inserting recipes
  const insertRecipe = db.prepare(`
    INSERT INTO recipes (cuisine, title, rating, prep_time, cook_time, total_time, description, nutrients, serves)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  // Use transaction for better performance
  const insertManyRecipes = db.transaction((recipes) => {
    let inserted = 0;
    let skipped = 0;

    for (const recipe of recipes) {
      try {
        // Handle NaN values - convert to null
        const rating = safeParseNumber(recipe.rating);
        const prepTime = safeParseInt(recipe.prep_time);
        const cookTime = safeParseInt(recipe.cook_time);
        const totalTime = safeParseInt(recipe.total_time);

        // Store nutrients as JSON string
        let nutrientsJson = null;
        if (recipe.nutrients) {
          // Clean up the nutrients object, removing any undefined/null values
          const cleanNutrients = {};
          for (const [key, value] of Object.entries(recipe.nutrients)) {
            if (value !== undefined && value !== null) {
              cleanNutrients[key] = value;
            }
          }
          if (Object.keys(cleanNutrients).length > 0) {
            nutrientsJson = JSON.stringify(cleanNutrients);
          }
        }

        // Insert recipe
        insertRecipe.run(
          recipe.cuisine || null,
          recipe.title || null,
          rating,
          prepTime,
          cookTime,
          totalTime,
          recipe.description || null,
          nutrientsJson,
          recipe.serves || null
        );

        inserted++;
      } catch (error) {
        console.error(`Error inserting recipe "${recipe.title || 'Unknown'}":`, error.message);
        skipped++;
      }
    }

    return { inserted, skipped };
  });

  // Execute transaction
  const { inserted, skipped } = insertManyRecipes(recipes);

  console.log(`\nSeed completed!`);
  console.log(`  ✓ Inserted: ${inserted} recipes`);
  if (skipped > 0) {
    console.log(`  ✗ Skipped: ${skipped} recipes`);
  }
  console.log(`\nDatabase is ready to use!`);
}

// Get JSON file path from command line argument
const jsonFilePath = process.argv[2];

if (!jsonFilePath) {
  console.error('Please provide the path to your recipes JSON file.');
  console.error('Usage: node scripts/seedDatabase.js <path-to-recipes.json>');
  process.exit(1);
}

seedDatabase(jsonFilePath);

