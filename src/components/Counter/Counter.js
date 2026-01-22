import React, { useState } from 'react';
import './Counter.css';

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="counter">
      <h3>Счетчик: {count}</h3>
      
      <div className="counter-value">{count}</div>
      
      <div className="counter-buttons">
        <button className="counter-button" onClick={decrement}>
          Уменьшить (-)
        </button>
        <button className="counter-button counter-button-reset" onClick={reset}>
          Сбросить
        </button>
        <button className="counter-button" onClick={increment}>
          Увеличить (+)
        </button>
      </div>
      
      <div className="counter-info">
        <p><strong>Текущее состояние:</strong> {count}</p>
        <p><strong>Четное:</strong> {count % 2 === 0 ? 'Да' : 'Нет'}</p>
        <p><strong>Положительное:</strong> {count > 0 ? 'Да' : count < 0 ? 'Нет' : 'Ноль'}</p>
      </div>
    </div>
  );
}

export default Counter;