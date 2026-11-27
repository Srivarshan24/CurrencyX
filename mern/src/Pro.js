import  { React,useState } from 'react';
import './Pro.css';

function App() {

  const [amount, setAmount] = useState('');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [result, setResult] = useState(0);


  const exchangeRates = {
    USD: 1.0,
    EUR: 0.92,
    GBP: 0.79,
    INR: 83.5,
    CAD: 1.36
  };

 
  const handleConvert = (e) => {
    e.preventDefault(); 

    if (!amount || isNaN(amount)) {
      alert("Please enter a valid number amount");
      return;
    }

    
    const amountInUSD = amount / exchangeRates[fromCurrency];
    const finalResult = amountInUSD * exchangeRates[toCurrency];

    
    setResult(finalResult.toFixed(2));
  };

  return (
    <div className="calculator-box">
      <h2>Currency Calculator</h2>
      
      <form onSubmit={handleConvert}>
        <div className="form-group">
          <label>Amount:</label>
          <input 
            type="number" 
            value={amount} 
            onChange={(e) => setAmount(e.target.value)} 
            placeholder="Enter amount"
          />
        </div>

        <div className="form-group">
          <label>From:</label>
          <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
            <option value="USD">USD - US Dollar</option>
            <option value="EUR">EUR - Euro</option>
            <option value="GBP">GBP - British Pound</option>
            <option value="INR">INR - Indian Rupee</option>
            <option value="CAD">CAD - Canadian Dollar</option>
          </select>
        </div>

        <div className="form-group">
          <label>To:</label>
          <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
            <option value="USD">USD - US Dollar</option>
            <option value="EUR">EUR - Euro</option>
            <option value="GBP">GBP - British Pound</option>
            <option value="INR">INR - Indian Rupee</option>
            <option value="CAD">CAD - Canadian Dollar</option>
          </select>
        </div>

        <button type="submit" className="convert-btn">Calculate</button>
      </form>

      {result > 0 && (
        <div className="result-display">
          <h3>Result:</h3>
          <p>{amount} {fromCurrency} = <strong>{result} {toCurrency}</strong></p>
        </div>
      )}
    </div>
  );
}

export default App;
