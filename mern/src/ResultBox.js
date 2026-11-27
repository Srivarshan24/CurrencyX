import React from 'react';

function ResultBox({ amount, fromCurrency, toCurrency, convertedAmount }) {
  return (
    <div className="output-card">
      <span>Converted Amount</span>
      <h2>
        {convertedAmount} {toCurrency}
      </h2>
      <p>
        {amount || 0} {fromCurrency} = {convertedAmount} {toCurrency}
      </p>
    </div>
  );
}

export default ResultBox;
