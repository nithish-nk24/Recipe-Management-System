import React, { memo } from 'react';
import StarRating from './StarRating';
import FilterInput from './FilterInput';
import NumericFilter from './NumericFilter';
import Pagination from './Pagination';
import './RecipeTable.css';

const RecipeTable = memo(({
  recipes,
  loading,
  onRowClick,
  filters,
  onFilterChange,
  page,
  limit,
  total,
  onPageChange,
  onLimitChange
}) => {
  const formatTime = (minutes) => {
    if (!minutes) return 'N/A';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const truncateText = (text, maxLength = 50) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading recipes...</p>
      </div>
    );
  }

  return (
    <div className="recipe-table-container">
      <div className="table-wrapper">
        <table className="recipe-table">
          <thead>
            <tr>
              <th>
                <div className="filter-header">
                  <span>Title</span>
                  <FilterInput
                    placeholder="Filter by title..."
                    value={filters.title}
                    onChange={(value) => onFilterChange('title', value)}
                  />
                </div>
              </th>
              <th>
                <div className="filter-header">
                  <span>Cuisine</span>
                  <FilterInput
                    placeholder="Filter by cuisine..."
                    value={filters.cuisine}
                    onChange={(value) => onFilterChange('cuisine', value)}
                  />
                </div>
              </th>
              <th>
                <div className="filter-header">
                  <span>Rating</span>
                  <NumericFilter
                    placeholder="e.g. 4.5"
                    value={filters.rating}
                    onChange={(value) => onFilterChange('rating', value)}
                    allowDecimals={true}
                  />
                </div>
              </th>
              <th>
                <div className="filter-header">
                  <span>Total Time</span>
                  <NumericFilter
                    placeholder="e.g. 120"
                    value={filters.total_time}
                    onChange={(value) => onFilterChange('total_time', value)}
                    allowDecimals={false}
                  />
                </div>
              </th>
              <th>
                <div className="filter-header">
                  <span>Serves</span>
                </div>
              </th>
              <th>
                <div className="filter-header">
                  <span>Calories</span>
                  <NumericFilter
                    placeholder="e.g. 400"
                    value={filters.calories}
                    onChange={(value) => onFilterChange('calories', value)}
                    allowDecimals={false}
                  />
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {recipes.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '3rem', border: 'none' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ fontSize: '3rem', opacity: 0.5 }}>📋</div>
                    <h3 style={{ fontSize: '1.25rem', color: '#495057', margin: 0 }}>No Results</h3>
                    <p style={{ fontSize: '1rem', color: '#6c757d', margin: 0 }}>
                      No recipes found. Try adjusting your filters.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              recipes.map((recipe) => (
                <tr
                  key={recipe.id}
                  className="recipe-row"
                  onClick={() => onRowClick(recipe)}
                >
                  <td className="title-cell" title={recipe.title}>
                    {truncateText(recipe.title, 40)}
                  </td>
                  <td>{recipe.cuisine || 'N/A'}</td>
                  <td>
                    <StarRating rating={recipe.rating} />
                  </td>
                  <td>{formatTime(recipe.total_time)}</td>
                  <td>{recipe.serves || 'N/A'}</td>
                  <td>
                    {recipe.nutrients?.calories || 'N/A'}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {recipes.length > 0 && (
        <Pagination
          page={page}
          limit={limit}
          total={total}
          onPageChange={onPageChange}
          onLimitChange={onLimitChange}
        />
      )}
    </div>
  );
});

RecipeTable.displayName = 'RecipeTable';

export default RecipeTable;

