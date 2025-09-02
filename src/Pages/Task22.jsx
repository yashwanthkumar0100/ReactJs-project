import React, { useState } from 'react';
import Header from '../componets/Header';

function Task22() {
  // 1. Array of objects state
  const [products, setProducts] = useState([
    { id: 1, name: 'hat', price: '100rs', color: 'red' },
    { id: 2, name: 'car', price: '500rs', color: 'green' },
    { id: 3, name: 'wire', price: '400rs', color: 'black' },
  ]);

  // 2. Standalone object state
  const [product, setProduct] = useState({
    name: 'watch',
    price: '250rs',
    color: 'blue',
  });

  // 3. Example of other data types in state
  const [count, setCount] = useState(0);       // number
  const [isAvailable, setIsAvailable] = useState(true);  // boolean
  const [text, setText] = useState('Hello');   // string
  const [list, setList] = useState([]);         // array

  // Update 2nd product in array (index 1)
  function updateSecondProduct() {
    setProducts((prevProducts) => {
      const updatedProducts = [...prevProducts];
      updatedProducts[2] = {...updatedProducts[1], name: 'goldbar', price: '100rs', color: 'red'};
      return updatedProducts;
    });
  }

  // Update 2 properties on standalone product object
  function updateProductProps() {
    setProduct((prevProduct) => ({ ...prevProduct, name: 'necklace', price: '500rs' }));
  }

  return (
    <div className="container mt-4">
     
      <h1>Task 22: React State Practice</h1>

      {/* Array of objects */}
      <section className="mb-4">
        <h3>1. Products Array</h3>
        <button className="btn btn-primary mb-2" onClick={updateSecondProduct}>
          Update Second Product
        </button>
        <div className="row">
          {products.map((prod) => (
            <div key={prod.id} className="col-md-4 mb-3">
              <div className="card p-3">
                <h5>{prod.name}</h5>
                <p><strong>Price:</strong> {prod.price}</p>
                <p><strong>Color:</strong> {prod.color}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Object with property updates */}
      <section className="mb-4">
        <h3>2. Single Product Object</h3>
        <button className="btn btn-success mb-2" onClick={updateProductProps}>
          Update Product Properties
        </button>
        <div className="card p-3">
          <p><strong>Name:</strong> {product.name}</p>
          <p><strong>Price:</strong> {product.price}</p>
          <p><strong>Color:</strong> {product.color}</p>
        </div>
      </section>

      {/* Different data types */}
      <section>
        <h3>3. Other State Data Types</h3>
        <p><strong>Number:</strong> {count}</p>
        <p><strong>Boolean:</strong> {isAvailable.toString()}</p>
        <p><strong>String:</strong> {text}</p>
        <p><strong>Array length:</strong> {list.length}</p>
      </section>
    </div>
  );
}

export default Task22;
