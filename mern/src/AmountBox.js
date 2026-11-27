import React from 'react';

function AmountBox({ amount, setAmount }) {
  return (
    <div className="field-box">
      <label>Amount</label>
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="0.00"
      />
    </div>
  );
}

export default AmountBox;
