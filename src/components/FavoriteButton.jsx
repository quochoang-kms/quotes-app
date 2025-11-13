import React from 'react';

const FavoriteButton = ({ isFavorite, onToggle }) => {
  return (
    <button
      className={`favorite-btn ${isFavorite ? 'active' : ''}`}
      onClick={onToggle}
      aria-label={isFavorite ? 'Bỏ yêu thích' : 'Thêm vào yêu thích'}
    >
      {isFavorite ? '❤️' : '🤍'}
    </button>
  );
};

export default FavoriteButton;