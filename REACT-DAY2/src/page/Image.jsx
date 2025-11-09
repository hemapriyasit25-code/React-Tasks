import React from 'react'
import { useState } from 'react'
import { useNavigate } from "react-router-dom"

function Image({ name, price, image }) 
{
  const navigate = useNavigate();
  const [num, setNum] = useState(0);


  const handleClick = () => 
  {
    const newNum = num + 1;
    setNum(newNum);

    
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    
    const cleanPrice = Number(price.replace(/[^\d]/g, ""));
    cart.push({ name, price: cleanPrice, quantity: 1 });

    
    localStorage.setItem("cart", JSON.stringify(cart));

  
    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    localStorage.setItem("total", total);

    console.log("Added to cart:", cart);
  
  };

  
  const handleClear = () => 
  {
    setNum(0);
    localStorage.removeItem("cart");
    localStorage.removeItem("total");
    console.log("Cart cleared");
    alert("Cart cleared!");
  };

  return (
    <div
      style={{
        backgroundColor: 'beige',
        width: '300px',
        height: '450px',
        border: '1px solid black',
        borderRadius: '5px',
        fontFamily: 'sans-serif',
        margin: '10px',
        padding: '2px',
        textAlign: 'center',
        display: 'inline-block'
      }}
    >
      <img
        src={image}
        alt="Item"
        style = 
             {{
               width: '290px',
               height: '250px'
             }}
      />
      <h3>{name}</h3>
      <p>Price: {price}</p>
      <p>Added: {num}</p>

      <button
        onClick={handleClick}
        style = 
              {{
                backgroundColor: 'green',
                fontFamily: 'cursive',
                color: 'white',
                cursor: 'pointer',
                borderRadius: '7px',
                marginRight: '10px'
              }}
      >
        ADD TO CART
      </button>

      <button
        onClick={handleClear}
        style = 
              {{
                backgroundColor: 'red',
                fontFamily: 'cursive',
                color: 'white',
                cursor: 'pointer',
                borderRadius: '7px',
              }}
      >
        CLEAR
      </button>
    </div>
  );
}

export default Image;
