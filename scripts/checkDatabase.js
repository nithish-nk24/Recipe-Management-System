const db = require('../config/database');

const countStmt = db.prepare('SELECT COUNT(*) as total FROM recipes');
const total = countStmt.get().total;

console.log(`Total recipes in database: ${total}`);

if (total > 0) {
  const sampleStmt = db.prepare('SELECT id, title FROM recipes LIMIT 5');
  const samples = sampleStmt.all();
  console.log('\nSample recipes:');
  samples.forEach(recipe => {
    console.log(`  ${recipe.id}: ${recipe.title}`);
  });
} else {
  console.log('\nDatabase is empty. Run: npm run seed recipes.json');
}

process.exit(0);


