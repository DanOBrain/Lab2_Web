import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <h2 className="header-title">Мое React Приложение</h2>
      <p className="header-subtitle">Собственная конфигурация Webpack + Babel</p>
    </header>
  );
}

export default Header;