import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const location = useLocation();

  return (
    <nav className="navigation">
      <Link
        to="/"
        className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
      >
        🏠 Trang chủ
      </Link>
      <Link
        to="/favorites"
        className={`nav-link ${location.pathname === '/favorites' ? 'active' : ''}`}
      >
        ❤️ Yêu thích
      </Link>
    </nav>
  );
};

export default Navigation;