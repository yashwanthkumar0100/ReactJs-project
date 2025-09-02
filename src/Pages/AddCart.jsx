import React from 'react';
import { useLocation } from 'react-router-dom';

function AddCart() {
  const location = useLocation();
  const product = location.state?.product;

  if (!product) {
    return (
      <div className="container mt-5">
        <h2>No product added to cart.</h2>
      </div>
    );
  }

  return (
    <div className="container mt-5" style={{ maxWidth: 600 }}>
      <h2>Added to Cart</h2>
      <img src={product.images?.[0]} alt={product.title} className="img-fluid mb-3" />
      <h4>{product.title}</h4>
      <p>{product.description}</p>
      <h5>${product.price}</h5>
      <div className="alert alert-success mt-3">This product has been added to your cart!</div>
    </div>
  );
}

export default AddCart;