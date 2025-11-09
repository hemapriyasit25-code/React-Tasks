import React from 'react'
import Image from './Image.jsx'
import gpayQR from '/src/assets/image-qr.png'
function Gpay() 
{
  const total = localStorage.getItem("total") || 0;
  return (
    <div style = 
               {{ 
                 textAlign: 'center', 
                 marginTop: '100px' 
               }}>
      <h1>GPay Payment</h1>
      <h2>Total Amount: ₹{total}</h2>
      <p>Scan QR or confirm payment on GPay app.</p>
      <img
        src={gpayQR}
        alt="GPay QR"
        style = 
               {{ 
                 width: "200px", 
                 marginTop: "20px", 
                 borderRadius: "10px" 
               }}
      />
      <p>Thank you for your purchase!</p>

    </div>
  );
}

export default Gpay;
