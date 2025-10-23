import React, { useState, useEffect } from 'react';


function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [isRunning, setIsRunning] = useState(false);


  useEffect(() => {
    let interval = null;
    
    if (isRunning) {
      interval = setInterval(() => {
        setCount(prevCount => prevCount + step);
      }, 1000);
    }

   
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, step]);


  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  const increment = () => setCount(count + step);
  const decrement = () => setCount(count - step);
  const reset = () => setCount(0);

  return (
    <div className="counter-container">
      <h1>Số lượng Khách hàng</h1>
      <p className="description">Đếm khách vào cửa hàng</p>

      <div className="counter-display">
        <h2 className="count-value">{count}</h2>
        <p style={{color: 'white', marginTop: '10px'}}>Người</p>
      </div>

      <div className="counter-controls">
        <button onClick={decrement} className="btn btn-danger">Ra {step}</button>
        <button onClick={reset} className="btn btn-secondary">Đặt lại</button>
        <button onClick={increment} className="btn btn-success">Vào {step}</button>
      </div>

      <div className="counter-settings">
        <label>
          Số lượng: 
          <input
            type="number"
            value={step}
            onChange={(e) => setStep(Number(e.target.value))}
            min="1"
            className="step-input"
          />
        </label>
      </div>

      <div className="auto-increment">
        <button 
          onClick={() => setIsRunning(!isRunning)}
          className={`btn ${isRunning ? 'btn-warning' : 'btn-primary'}`}
        >
          {isRunning ? 'Dừng tự động' : 'Tự động đếm'}
        </button>
        {isRunning && <p className="running-indicator">Đang tự động đếm khách...</p>}
      </div>
    </div>
  );
}

export default Counter;

