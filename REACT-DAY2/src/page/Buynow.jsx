import React from 'react'
import { useNavigate } from 'react-router-dom'

function Buynow() {
  const navigate = useNavigate();

  // Get total from localStorage
  const total = localStorage.getItem("total") || 0;

  const handleCash = () => {
    navigate('/Cash'); // ✅ go to Cash page
  };

  const handleGpay = () => {
    navigate('/Gpay'); // ✅ go to Gpay page
  };

  return (
    <div 
      style={{
        borderColor: 'aqua',
        borderWidth: '2px',
        borderStyle: 'solid',
        height: '500px',
        width: '500px',
        marginLeft: '500px',
        marginTop: '100px',
        filter: 'drop-shadow(0 0 2em #28a745)',
        textAlign: 'center',
        paddingTop: '50px',
        fontFamily: 'sans-serif'
      }}
    >
      <h2>Total Amount: ₹{total}</h2>

      <button 
        onClick={handleCash}
        style={{
          backgroundColor: 'red',
          fontFamily: 'cursive',
          color: 'white',
          cursor: 'pointer',
          borderRadius: '7px',
          marginTop: '50px',
          width: '100px',
          height: '40px'
        }}
      >
        CASH
      </button>

      <button 
        onClick={handleGpay}
        style={{
          backgroundColor: 'red',
          fontFamily: 'cursive',
          color: 'white',
          cursor: 'pointer',
          borderRadius: '7px',
          marginLeft: '20px',
          marginTop: '50px',
          width: '100px',
          height: '40px'
        }}
      >
        GPAY
      </button>
    </div>
  );
}

export default Buynow;
