import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  function handleAddCart() {
    alert(`Added ${product.title} to cart!`);
    // Add your cart logic here
  }

  if (!product) return <div className="container mt-5">Loading...</div>;

  return (
    <div className="container mt-5" style={{ maxWidth: 600 }}>
      <h2>{product.title}</h2>
      <img src={product.images?.[0]} alt={product.title} className="img-fluid mb-3" />
      <p>{product.description}</p>
      <h4>${product.price}</h4>
      <button className="btn btn-primary" onClick={handleAddCart}>Add Cart</button>
    </div>
  );
}

export default ProductDetails;