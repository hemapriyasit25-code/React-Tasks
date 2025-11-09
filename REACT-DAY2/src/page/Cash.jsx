import React from 'react'

function Cash() 
{
  const total = localStorage.getItem("total") || 0;
  return (
    <div style = 
             {{ 
               textAlign: 'center', 
               marginTop: '100px' 
             }}>
      <h1>Cash Payment</h1>
      <h2>Total Amount: ₹{total}</h2>
      <p>Thank you for your purchase!</p>
    </div>
  );
}

export default Cash;
