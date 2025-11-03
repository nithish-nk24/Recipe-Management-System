import React, { useState, useEffect, useCallback, useRef } from 'react';
import RecipeTable from './components/RecipeTable';
import RecipeDrawer from './components/RecipeDrawer';
import './App.css';

function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(15);
  const [total, setTotal] = useState(0);
  // Display filters - what user sees (updates immediately)
  const [displayFilters, setDisplayFilters] = useState({
    title: '',
    cuisine: '',
    rating: '',
    total_time: '',
    calories: ''
  });
  // Search filters - what we actually search with (debounced)
  const [searchFilters, setSearchFilters] = useState({
    title: '',
    cuisine: '',
    rating: '',
    total_time: '',
    calories: ''
  });

  const fetchRecipes = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      
      // Build search params
      Object.keys(searchFilters).forEach(key => {
        if (searchFilters[key]) {
          params.append(key, searchFilters[key]);
        }
      });

      params.append('page', page);
      params.append('limit', limit);

      // Always use search endpoint if any filter is active
      const hasFilters = searchFilters.title || searchFilters.cuisine || searchFilters.rating || searchFilters.total_time || searchFilters.calories;
      const url = hasFilters
        ? `/api/recipes/search?${params.toString()}`
        : `/api/recipes?${params.toString()}`;

      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      setRecipes(data.data || []);
      setTotal(data.total || (data.data ? data.data.length : 0));
    } catch (error) {
      console.error('Error fetching recipes:', error);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  }, [page, limit, searchFilters]);

  // Debounce filter changes - update search filters after user stops typing
  const debounceTimer = useRef(null);

  useEffect(() => {
    // Clear existing timer
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    // Set new timer to update search filters after 500ms of no typing
    debounceTimer.current = setTimeout(() => {
      setSearchFilters(displayFilters);
      setPage(1); // Reset to first page when filter changes
    }, 500);

    // Cleanup on unmount
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, [displayFilters]);

  useEffect(() => {
    fetchRecipes();
  }, [fetchRecipes]);

  const handleRowClick = (recipe) => {
    setSelectedRecipe(recipe);
    setDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
    setSelectedRecipe(null);
  };

  const handleFilterChange = (field, value) => {
    // Update display filters immediately (what user sees)
    setDisplayFilters(prev => ({
      ...prev,
      [field]: value
    }));
    // Search filters will be updated via debounce effect
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  const handleLimitChange = (newLimit) => {
    setLimit(newLimit);
    setPage(1); // Reset to first page when limit changes
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Recipe Management System</h1>
      </header>
      <main className="App-main">
        <RecipeTable
          recipes={recipes}
          loading={loading}
          onRowClick={handleRowClick}
          filters={displayFilters}
          onFilterChange={handleFilterChange}
          page={page}
          limit={limit}
          total={total}
          onPageChange={handlePageChange}
          onLimitChange={handleLimitChange}
        />
      </main>
      <RecipeDrawer
        recipe={selectedRecipe}
        open={drawerOpen}
        onClose={handleCloseDrawer}
      />
    </div>
  );
}

export default App;

