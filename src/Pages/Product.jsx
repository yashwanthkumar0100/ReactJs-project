import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Header from '../componets/Header';
import '../App.css';

function Product() {
  const [products, setProducts] = useState([]);
  const [showProducts, setShowProducts] = useState(false);
  const navigate = useNavigate();

  async function fetchProducts() {
    let response = await fetch("https://dummyjson.com/products");
    let data = await response.json();
    setProducts(data.products);
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  function handleProducts() {
    setShowProducts(true);
  }

  function handleLogin() {
    navigate('/Login');
  }

  function handleSignup() {
    navigate('/Signup');
  }

  return (
    <div className='page'>
      <h1>Product Page</h1>
      <br />

      <div className="mb-3">
        <button className="btn btn-outline-primary me-2" onClick={handleLogin}>Login</button>
        <button className="btn btn-primary" onClick={handleSignup}>Signup</button>
      </div>

      <button className="btn btn-success mb-3" onClick={handleProducts}>SEE MORE</button>

      <div className='container'>
        <div className='row card-products'>
          {showProducts && products.map((ele, index) => (
            <div className="card col-12 col-md-12 col-lg-3 mb-4" key={index}>
              <Link to={`/Product/${ele.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <img src={ele.images[0]} className="card-img-top" alt={ele.title} />
                <div className="card-body">
                  <h5 className="card-title">{ele.title}</h5>
                  <p className="card-text">{ele.description}</p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Product;