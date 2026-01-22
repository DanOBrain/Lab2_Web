import React from 'react';
import './App.css';
import Header from './components/Header/Header';
import Counter from './components/Counter/Counter';

function App() {
  return (
    <div className="app">
      <Header />
      
      <h1 className="app-title">React + Webpack Приложение</h1>
      
      <p className="app-description">
        Это React-приложение с собственной конфигурацией Webpack и Babel.
        Демонстрирует работу с компонентами, стилями и инструментами сборки.
        Автор: Давлетов Динис
      </p>
      
      <div className="components-container">
        <div className="component-card">
          <h3>Компонент 1: Заголовок</h3>
          <Header />
        </div>
        
        <div className="component-card">
          <h3>Компонент 2: Счетчик</h3>
          <Counter />
        </div>
      </div>
      
      <div className="component-card" style={{marginTop: '30px'}}>
        <h3>Информация о сборке</h3>
        <p><strong>Режим:</strong> {process.env.NODE_ENV || 'development'}</p>
        <p><strong>Технологии:</strong> React 18, Webpack 5, Babel 7</p>
        <p><strong>Dev-сервер:</strong> Webpack Dev Server</p>
      </div>
    </div>
  );
}

export default App;