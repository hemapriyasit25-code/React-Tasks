import React from "react";
import {Routes, Route } from "react-router-dom";
import Page from "./page/Page.jsx";
import Card from "./page/Card.jsx";
import Buynow from './page/Buynow.jsx'
import Cash from "./page/Cash.jsx";     
import Gpay from "./page/Gpay.jsx";   

function App() {
  return (
<>      <Routes>
                <Route path="/" element={<Page />} />
                <Route path="/page" element={<Page />} />
                <Route path="/card" element={<Card />} />
                <Route path="/Buynow" element={<Buynow />} />
                <Route path="/cash" element={<Cash />} />   
                <Route path="/gpay" element={<Gpay />} /> 
        </Routes>
    </>
  );
}

export default App;
