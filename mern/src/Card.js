import React, { useState } from 'react';

function Card() {
  const [amount, setAmount] = useState('');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [result, setResult] = useState('');

  const manualRates = {
    USD: 1.0,
    EUR: 0.92,
    GBP: 0.79,
    INR: 83.5,
    CAD: 1.36
  };

  const executeConversion = (e) => {
    e.preventDefault();
    if (!amount || isNaN(amount) || amount <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    const baseUSD = amount / manualRates[fromCurrency];
    const finalAmount = baseUSD * manualRates[toCurrency];
    setResult(finalAmount.toFixed(2));
  };

  return (
    <div className="converter-panel">
      <div className="panel-header">
        <h2>Global Exchange Rates</h2>
        <p>Live calculation data based on static assignment parameters</p>
      </div>

      <form onSubmit={executeConversion} className="converter-form">
        <div className="form-field full-width">
          <label>Transaction Amount</label>
          <input 
            type="number" 
            value={amount} 
            onChange={(e) => setAmount(e.target.value)} 
            placeholder="0.00"
            className="input-field"
          />
        </div>

        <div className="grid-split">
          <div className="form-field">
            <label>Source Currency</label>
            <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)} className="select-field">
              <option value="USD">🇺🇸 USD - US Dollar</option>
              <option value="EUR">🇪🇺 EUR - Euro</option>
              <option value="GBP">🇬🇧 GBP - British Pound</option>
              <option value="INR">🇮🇳 INR - Indian Rupee</option>
              <option value="CAD">🇨🇦 CAD - Canadian Dollar</option>
            </select>
          </div>

          <div className="form-field">
            <label>Target Currency</label>
            <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)} className="select-field">
              <option value="USD">🇺🇸 USD - US Dollar</option>
              <option value="EUR">🇪🇺 EUR - Euro</option>
              <option value="GBP">🇬🇧 GBP - British Pound</option>
              <option value="INR">🇮🇳 INR - Indian Rupee</option>
              <option value="CAD">🇨🇦 CAD - Canadian Dollar</option>
            </select>
          </div>
        </div>

        <button type="submit" className="action-submit-btn">Convert Funds</button>
      </form>

      {result && (
        <div className="output-billboard">
          <span className="billboard-tag">Calculated Breakdown</span>
          <div className="billboard-value">
            {amount} <span className="currency-lbl">{fromCurrency}</span> = 
            <strong className="accent-text"> {result} <span className="currency-lbl">{toCurrency}</span></strong>
          </div>
        </div>
      )}
    </div>
  );
}

export default Card;
