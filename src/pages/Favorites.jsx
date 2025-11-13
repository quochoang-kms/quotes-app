import React, { useState, useEffect } from 'react';
import QuoteCard from '../components/QuoteCard';
import { storageService } from '../services/storageService';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const favs = await storageService.getFavorites();
      setFavorites(favs);
    } catch (error) {
      console.error('Error loading favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavorite = async (quoteId) => {
    try {
      await storageService.removeFavorite(quoteId);
      setFavorites(favorites.filter(fav => fav.id !== quoteId));
    } catch (error) {
      console.error('Error removing favorite:', error);
    }
  };

  if (loading) {
    return <div className="loading">Đang tải...</div>;
  }

  return (
    <div className="favorites-page">
      <h1 className="page-title">❤️ Danh Ngôn Yêu Thích</h1>

      {favorites.length === 0 ? (
        <div className="empty-state">
          <p>📝 Chưa có danh ngôn yêu thích nào</p>
          <p className="empty-hint">Hãy thêm những danh ngôn bạn thích từ trang chủ!</p>
        </div>
      ) : (
        <div className="favorites-list">
          {favorites.map((quote) => (
            <div key={quote.id} className="favorite-item">
              <QuoteCard quote={quote} showNewButton={false} />
              <button
                className="remove-btn"
                onClick={() => handleRemoveFavorite(quote.id)}
              >
                🗑️ Xóa
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;