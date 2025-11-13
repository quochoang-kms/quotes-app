import React from 'react';
import '../styles/QuoteCard.css';

const QuoteCard = ({ quote, onNewQuote, showNewButton = true }) => {
  return (
    <div className="quote-card">
      <div className="quote-content">
        <p className="quote-text">"{quote.text}"</p>
        <p className="quote-author">— {quote.author}</p>
      </div>

      {showNewButton && (
        <button className="new-quote-btn" onClick={onNewQuote}>
          ✨ Quote Mới
        </button>
      )}
    </div>
  );
};

export default QuoteCard;