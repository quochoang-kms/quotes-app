import React, { useState, useEffect } from 'react';
import QuoteCard from '../components/QuoteCard';
import FavoriteButton from '../components/FavoriteButton';
import { getRandomQuote } from '../services/quotesData';
import { storageService } from '../services/storageService';

const Home = () => {
  const [currentQuote, setCurrentQuote] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    loadNewQuote();
  }, []);

  const loadNewQuote = async () => {
    setIsAnimating(true);

    setTimeout(async () => {
      const quote = getRandomQuote();
      setCurrentQuote(quote);

      const favorite = await storageService.isFavorite(quote.id);
      setIsFavorite(favorite);

      setIsAnimating(false);
    }, 300);
  };

  const handleToggleFavorite = async () => {
    if (!currentQuote) return;

    try {
      if (isFavorite) {
        await storageService.removeFavorite(currentQuote.id);
        setIsFavorite(false);
      } else {
        await storageService.addFavorite(currentQuote);
        setIsFavorite(true);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  if (!currentQuote) {
    return <div className="loading">Đang tải...</div>;
  }

  return (
    <div className="home-page">
      <h1 className="page-title">📖 Danh Ngôn Hàng Ngày</h1>

      <div className={`quote-container ${isAnimating ? 'fade-out' : 'fade-in'}`}>
        <QuoteCard
          quote={currentQuote}
          onNewQuote={loadNewQuote}
        />
      </div>

      <FavoriteButton
        isFavorite={isFavorite}
        onToggle={handleToggleFavorite}
      />
    </div>
  );
};

export default Home;