import React from 'react';

function CurrencySelect({ label, selectedCurrency, onChangeCurrency, currencyList }) {
  return (
    <div className="field-box">
      <label>{label}</label>
      <select value={selectedCurrency} onChange={(e) => onChangeCurrency(e.target.value)}>
        {currencyList.map((code) => (
          <option key={code} value={code}>
            {code}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CurrencySelect;
