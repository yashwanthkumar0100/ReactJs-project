import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Header from "./componets/Header.jsx";
import Task21 from './Pages/Task21.jsx';
import Product from './Pages/Product.jsx';
import Task22 from './Pages/Task22.jsx';
import Home from './Pages/Home.jsx';
import Task23 from './Pages/Task23.jsx';
import Task24 from './Pages/Task24.jsx';
import Task26 from './Pages/Task26.jsx';
import Login from "./Pages/Login.jsx";
import Signup from "./Pages/Signup.jsx";


function App() {
  return (
    <div>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/Products" element={<Product />} />
          <Route path="/Task21" element={<Task21 />} />
          <Route path="/Task22" element={<Task22 />} />
          <Route path="/Home" element={<Home />} />
          <Route path="/Task23" element={<Task23 />} />
          <Route path="/Task24" element={<Task24 />} />
          <Route path="/Task26" element={<Task26 />} />
        
          <Route path="/Login" element={<Login />} />
          <Route path="/Signup" element={<Signup />} />
         
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;