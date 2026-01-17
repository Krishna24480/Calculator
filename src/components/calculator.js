import React, { useState } from 'react';
import './calculator.css';

const Calculator = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput('');
    setResult('');
  };

  const handleCalculate = () => {
    try {
      // Evaluate the expression safely
      // eslint-disable-next-line no-eval
      const evalResult = eval(input);
      setResult(evalResult);
    } catch {
      setResult('Error');
    }
  };

  return (
<div className='Calculator'>
  <div>
      <h2 className="calculator-title">Calculator</h2>
      <input className="calculator-input"
        type="text"
        value={input}
        readOnly
      />
      <div className="calculator-row">
        <button onClick={handleClear}>C</button>
        <button onClick={() => handleClick('(')}>(</button>
        <button onClick={() => handleClick(')')}>)</button>
        <button onClick={() => handleClick('/')}>÷</button>
      </div>
      <div className="calculator-btn">
        {[1,2,3].map(n => (
          <button key={n} onClick={() => handleClick(n.toString())}>{n}</button>
        ))}
        <button onClick={() => handleClick('*')}>×</button>
      </div>
      <div className="calculator-btn">
        {[4,5,6].map(n => (
          <button key={n} onClick={() => handleClick(n.toString())}>{n}</button>
        ))}
        <button onClick={() => handleClick('-')}>−</button>
      </div>
      <div className="calculator-btn">
        {[7,8,9].map(n => (
          <button key={n} onClick={() => handleClick(n.toString())}>{n}</button>
        ))}
        <button onClick={() => handleClick('+')}>+</button>
      </div>
      <div className="calculator-btn">
        <button onClick={() => handleClick('0')}>0</button>
        <button onClick={() => handleClick('.')}>.</button>
        <button onClick={handleCalculate}>=</button>
      </div>
      <div className="calculator-result">
        {result !== '' && <span>Result: {result}</span>}
      </div>
    </div>
</div>
   
  );
};

export default Calculator;