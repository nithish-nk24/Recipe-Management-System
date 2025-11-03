import React from 'react';
import './Pagination.css';

const Pagination = ({ page, limit, total, onPageChange, onLimitChange }) => {
  const totalPages = Math.ceil(total / limit);
  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  const handleLimitChange = (e) => {
    onLimitChange(parseInt(e.target.value));
  };

  return (
    <div className="pagination-container">
      <div className="pagination-info">
        <span>
          Showing {start}-{end} of {total} recipes
        </span>
        <div className="limit-selector">
          <label htmlFor="limit-select">Results per page:</label>
          <select
            id="limit-select"
            value={limit}
            onChange={handleLimitChange}
            className="limit-select"
          >
            <option value={15}>15</option>
            <option value={20}>20</option>
            <option value={25}>25</option>
            <option value={30}>30</option>
            <option value={40}>40</option>
            <option value={50}>50</option>
          </select>
        </div>
      </div>
      <div className="pagination-controls">
        <button
          className="pagination-btn"
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
        >
          Previous
        </button>
        <span className="page-numbers">
          Page {page} of {totalPages || 1}
        </span>
        <button
          className="pagination-btn"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;


