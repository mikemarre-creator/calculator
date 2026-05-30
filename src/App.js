import './App.css';
import NumberButton from "./components/numberButton.js"
import React, { useState, useEffect, useCallback } from 'react';
import { safeEvaluate, formatResult } from './utils/calculate';


function App() {
  const [display, setDisplay] = useState("0");
  const [equation, setEquation] = useState("");
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('calculator-history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [showHistory, setShowHistory] = useState(false);
  const [copied, setCopied] = useState(false);

  // Persist history to localStorage
  useEffect(() => {
    localStorage.setItem('calculator-history', JSON.stringify(history));
  }, [history]);

  const handleNumberClick = (num) => {
    setDisplay(prev => prev === "0" ? num : prev + num);
  };

  const handleDecimalClick = () => {
    // Check if current number already has a decimal
    const parts = display.split(/[\+\-\*\/]/);
    const currentNumber = parts[parts.length - 1];
    if (!currentNumber.includes('.')) {
      setDisplay(prev => prev + '.');
    }
  };

  const handleOperatorClick = (op) => {
    // If there's a pending equation, evaluate first (chained calculation)
    if (equation && display) {
      const fullEquation = equation + display;
      const result = safeEvaluate(fullEquation);
      if (result !== null) {
        setDisplay(String(result));
        setEquation("");
      }
    }

    if (display === "0" && !equation) return;

    const opSymbol = op === '*' ? '×' : op === '/' ? '÷' : op;
    setEquation(display + " " + opSymbol + " ");
    setDisplay("0");
  };

  const handleClear = () => {
    setDisplay("0");
    setEquation("");
  };

  const handleBackspace = () => {
    if (equation) return; // Don't backspace into the equation line
    setDisplay(prev => prev.length > 1 ? prev.slice(0, -1) : "0");
  };

  const handleSignToggle = () => {
    if (display === "0" || equation) return;
    setDisplay(prev => prev.startsWith('-') ? prev.slice(1) : '-' + prev);
  };

  const handlePercentage = () => {
    const num = parseFloat(display);
    if (isNaN(num)) return;
    const result = num / 100;
    setDisplay(String(Math.round(result * 100000000) / 100000000));
  };

  const handleEqual = () => {
    if (!equation) return;

    const fullEquation = equation + display;
    const result = safeEvaluate(fullEquation);

    if (result !== null) {
      const entry = { equation: fullEquation, result: formatResult(result) };
      setHistory([entry, ...history].slice(0, 50)); // Keep last 50
      setDisplay(formatResult(result));
      setEquation("");
    } else {
      setDisplay("Error");
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(display).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  const handleHistoryClick = (entry) => {
    setDisplay(entry.result);
    setEquation(entry.equation + " =");
    setShowHistory(false);
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem('calculator-history');
  };

  // Keyboard support
  const handleKeyDown = useCallback((e) => {
    const key = e.key;

    if (key >= '0' && key <= '9') {
      e.preventDefault();
      handleNumberClick(key);
    } else if (key === '.') {
      e.preventDefault();
      handleDecimalClick();
    } else if (key === '+') {
      e.preventDefault();
      handleOperatorClick('+');
    } else if (key === '-') {
      e.preventDefault();
      handleOperatorClick('-');
    } else if (key === '*') {
      e.preventDefault();
      handleOperatorClick('*');
    } else if (key === '/') {
      e.preventDefault();
      handleOperatorClick('/');
    } else if (key === 'Enter' || key === '=') {
      e.preventDefault();
      handleEqual();
    } else if (key === 'Backspace') {
      e.preventDefault();
      handleBackspace();
    } else if (key === 'Escape' || key === 'Delete') {
      e.preventDefault();
      handleClear();
    }
  }, [display, equation]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="App">
      <header className="App-header">
        <div className="calculator">
          <div className="top-bar">
            <button className="history-toggle" onClick={() => setShowHistory(!showHistory)}>
              {showHistory ? '✕' : '🕘'}
            </button>
          </div>
          <div className="display" onClick={handleCopy}>
            <div className="equation">{equation}</div>
            <div className="current">
              {display}
              {copied && <span className="copy-toast">Copied!</span>}
            </div>
          </div>
          <div className="buttons">
            {/* Row 1 */}
            <NumberButton value="C" variant="utility" onClick={handleClear} />
            <NumberButton value="+/-" variant="utility" onClick={handleSignToggle} />
            <NumberButton value="%" variant="utility" onClick={handlePercentage} />
            <NumberButton value="÷" variant="operator" onClick={() => handleOperatorClick('/')} />

            {/* Row 2 */}
            <NumberButton value="1" variant="number" onClick={() => handleNumberClick("1")} />
            <NumberButton value="2" variant="number" onClick={() => handleNumberClick("2")} />
            <NumberButton value="3" variant="number" onClick={() => handleNumberClick("3")} />
            <NumberButton value="×" variant="operator" onClick={() => handleOperatorClick('*')} />

            {/* Row 3 */}
            <NumberButton value="4" variant="number" onClick={() => handleNumberClick("4")} />
            <NumberButton value="5" variant="number" onClick={() => handleNumberClick("5")} />
            <NumberButton value="6" variant="number" onClick={() => handleNumberClick("6")} />
            <NumberButton value="-" variant="operator" onClick={() => handleOperatorClick('-')} />

            {/* Row 4 */}
            <NumberButton value="7" variant="number" onClick={() => handleNumberClick("7")} />
            <NumberButton value="8" variant="number" onClick={() => handleNumberClick("8")} />
            <NumberButton value="9" variant="number" onClick={() => handleNumberClick("9")} />
            <NumberButton value="+" variant="operator" onClick={() => handleOperatorClick('+')} />

            {/* Row 5 */}
            <NumberButton value="⌫" variant="utility" onClick={handleBackspace} />
            <NumberButton value="0" variant="number" onClick={() => handleNumberClick("0")} />
            <NumberButton value="." variant="number" onClick={handleDecimalClick} />
            <NumberButton value="=" variant="equals" onClick={handleEqual} />
          </div>

          {showHistory && (
            <div className="history-panel">
              <div className="history-header">
                <span>History</span>
                <button className="clear-history-btn" onClick={handleClearHistory}>Clear</button>
              </div>
              <div className="history-list">
                {history.length === 0 ? (
                  <div className="history-empty">No calculations yet</div>
                ) : (
                  history.map((entry, index) => (
                    <div key={index} className="history-item" onClick={() => handleHistoryClick(entry)}>
                      <div className="history-equation">{entry.equation}</div>
                      <div className="history-result">= {entry.result}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </header>
    </div>
  );
}

export default App;
