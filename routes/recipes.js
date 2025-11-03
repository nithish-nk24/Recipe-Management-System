const express = require('express');
const router = express.Router();
const RecipeService = require('../services/recipeService');
const { parseQueryValue } = require('../utils/queryParser');

// GET /api/recipes - Get all recipes with pagination (sorted by rating DESC)
router.get('/', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10
    } = req.query;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const offset = (pageNum - 1) * limitNum;

    const result = RecipeService.getAllRecipes(offset, limitNum);
    
    res.json({
      page: pageNum,
      limit: limitNum,
      total: result.total,
      data: result.recipes
    });
  } catch (error) {
    console.error('Error fetching recipes:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching recipes',
      error: error.message
    });
  }
});

// GET /api/recipes/search - Search recipes with filters
// Supports format: ?calories=<=400&title=pie&rating=>=4.5
router.get('/search', async (req, res) => {
  try {
    const {
      calories,
      title,
      cuisine,
      total_time,
      rating,
      page = 1,
      limit = 10
    } = req.query;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const offset = (pageNum - 1) * limitNum;

    // Build filters object - parse operators from values
    const filters = {};

    if (calories !== undefined && calories !== null && calories !== '') {
      const parsed = parseQueryValue(calories);
      if (parsed.value !== '' && !isNaN(parseFloat(parsed.value))) {
        filters.calories = parseFloat(parsed.value);
        filters.caloriesOp = parsed.operator || '=';
      }
    }

    if (title !== undefined && title !== null && title !== '') {
      filters.title = title;
    }

    if (cuisine !== undefined && cuisine !== null && cuisine !== '') {
      filters.cuisine = cuisine;
    }

    if (total_time !== undefined && total_time !== null && total_time !== '') {
      const parsed = parseQueryValue(total_time);
      if (parsed.value !== '' && !isNaN(parseInt(parsed.value))) {
        filters.total_time = parseInt(parsed.value);
        filters.total_timeOp = parsed.operator || '=';
      }
    }

    if (rating !== undefined && rating !== null && rating !== '') {
      const parsed = parseQueryValue(rating);
      if (parsed.value !== '' && !isNaN(parseFloat(parsed.value))) {
        filters.rating = parseFloat(parsed.value);
        filters.ratingOp = parsed.operator || '=';
      }
    }

    const result = RecipeService.searchRecipes(filters, offset, limitNum);
    
    res.json({
      page: pageNum,
      limit: limitNum,
      total: result.total,
      data: result.recipes
    });
  } catch (error) {
    console.error('Error searching recipes:', error);
    res.status(500).json({
      success: false,
      message: 'Error searching recipes',
      error: error.message
    });
  }
});

// GET /api/recipes/:id - Get a single recipe by ID
router.get('/:id', async (req, res) => {
  try {
    const recipeId = parseInt(req.params.id);
    const recipe = RecipeService.getRecipeById(recipeId);
    
    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: 'Recipe not found'
      });
    }
    
    res.json({
      success: true,
      data: recipe
    });
  } catch (error) {
    console.error('Error fetching recipe:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching recipe',
      error: error.message
    });
  }
});

module.exports = router;

