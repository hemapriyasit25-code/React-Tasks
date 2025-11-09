
import React from 'react'
import  { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Buynow from './Buynow.jsx';

function Card() 
{
  const navigate = useNavigate();


  const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
  const [cart, setCart] = useState(storedCart);

  const handleClear = () => 
  {
    localStorage.removeItem("cart");
    setCart([]);
    console.log("Text cleared");
    alert("Cart cleared!");
  };

  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div style = 
             {{ 
               padding: '20px' 
             }}>
      <h1>Cart Page</h1>
      {
        cart.length === 0 ? (<p>Your cart is empty</p>) : (
          <div>
            {
            cart.map((item, index) => 
              (
              <div
                key={index}
                style = 
                {{
                  borderBottom: '1px solid gray',
                  marginBottom: '10px'
                }}
              >
                <h3>{item.name}</h3>
                <p>Price: ₹{item.price}</p>
                <p>Quantity: {item.quantity}</p>
                <p>Subtotal: ₹{item.price * item.quantity}</p>
              </div>
            ))}
            <h2>Total Price: ₹{totalPrice}</h2>
          </div>
      )}

      <button
        onClick={() => navigate('/Page')}
        style={{ marginRight: '10px' }}
      >
        Go Back
      </button>

      <button onClick={() => navigate('/Buynow')}>
        Buy Now
      </button>

      <button
        onClick={handleClear}
        style={{
          backgroundColor: 'red',
          fontFamily: 'cursive',
          color: 'white',
          cursor: 'pointer',
          borderRadius: '7px',
          marginLeft: '10px'
        }}
      >
        Clear
      </button>
    </div>
  );
}

export default Card;
