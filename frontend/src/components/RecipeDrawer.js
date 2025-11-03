import React, { useState } from 'react';
import './RecipeDrawer.css';

const RecipeDrawer = ({ recipe, open, onClose }) => {
  const [timeExpanded, setTimeExpanded] = useState(false);

  if (!recipe) return null;

  const formatTime = (minutes) => {
    if (!minutes) return 'N/A';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const nutritionFields = [
    { key: 'calories', label: 'Calories' },
    { key: 'carbohydrateContent', label: 'Carbohydrate' },
    { key: 'cholesterolContent', label: 'Cholesterol' },
    { key: 'fiberContent', label: 'Fiber' },
    { key: 'proteinContent', label: 'Protein' },
    { key: 'saturatedFatContent', label: 'Saturated Fat' },
    { key: 'sodiumContent', label: 'Sodium' },
    { key: 'sugarContent', label: 'Sugar' },
    { key: 'fatContent', label: 'Fat' }
  ];

  return (
    <>
      {open && <div className="drawer-overlay" onClick={onClose}></div>}
      <div className={`recipe-drawer ${open ? 'open' : ''}`}>
        <div className="drawer-header">
          <div className="drawer-header-content">
            <h2>{recipe.title}</h2>
            <p className="drawer-cuisine">{recipe.cuisine}</p>
          </div>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <div className="drawer-body">
          <div className="detail-section">
            <div className="detail-row">
              <span className="detail-key">Description:</span>
              <span className="detail-value">{recipe.description || 'N/A'}</span>
            </div>
          </div>

          <div className="detail-section">
            <div className="detail-row">
              <span className="detail-key">Total Time:</span>
              <span className="detail-value">{formatTime(recipe.total_time)}</span>
              {(recipe.prep_time || recipe.cook_time) && (
                <button
                  className="expand-btn"
                  onClick={() => setTimeExpanded(!timeExpanded)}
                >
                  {timeExpanded ? '▼' : '▶'}
                </button>
              )}
            </div>
            {timeExpanded && (
              <div className="time-details">
                <div className="detail-row">
                  <span className="detail-key">Prep Time:</span>
                  <span className="detail-value">{formatTime(recipe.prep_time)}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-key">Cook Time:</span>
                  <span className="detail-value">{formatTime(recipe.cook_time)}</span>
                </div>
              </div>
            )}
          </div>

          {recipe.nutrients && (
            <div className="detail-section">
              <h3 className="nutrition-header">Nutrition</h3>
              <table className="nutrition-table">
                <tbody>
                  {nutritionFields.map((field) => (
                    <tr key={field.key}>
                      <td className="nutrition-key">{field.label}:</td>
                      <td className="nutrition-value">
                        {recipe.nutrients[field.key] || 'N/A'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default RecipeDrawer;


