import React from 'react';
import './EmptyState.css';

const EmptyState = ({ message = 'No data found.' }) => {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">📋</div>
      <h3 className="empty-state-title">No Results</h3>
      <p className="empty-state-message">{message}</p>
    </div>
  );
};

export default EmptyState;


