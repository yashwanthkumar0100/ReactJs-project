import { useState } from "react";

function Task21() {
  // -------- Task 21.1: Employee UseState --------
  const [employee, setEmployee] = useState([
    { name: "yash", age: 32, salary: "54k", designation: "agent" },
    { name: "ravi", age: 23, salary: "56k", designation: "aiagent" }
  ]);

  // -------- Task 21.2: Update product properties --------
  const [product, setProduct] = useState({
    name: "hat",
    price: "100",
    color: "red"
  });

  function updateColor() {
    setProduct(prev => ({
      ...prev,
      name: "bat",
      price: "100",
      color: "green"
    }));
  }

  function updateName() {
    setProduct(prev => ({
      ...prev,
      name: "goldbar",
      price: "100",
      color: "red"
    }));
  }

  
  return (
    <div>
      {/* Task 21.1 */}
      <div className="show">
        <h1>21.1 UseState – Employee List</h1>
        {employee.map((ele, index) => (
          <div key={index}>
            <p><strong>Name:</strong> {ele.name}</p>
            <p><strong>Age:</strong> {ele.age}</p>
            <p><strong>Salary:</strong> {ele.salary}</p>
            <p><strong>Designation:</strong> {ele.designation}</p>
            <hr />
          </div>
        ))}
      </div>

      {/* Task 21.2 */}
      <div className="Task2">
        <h1>21.2 Update Product</h1>

        <button onClick={updateName} className="btn btn-primary m-2">Update Name</button>
        <button onClick={updateColor} className="btn btn-success m-2">Update Color</button>

        <p><strong>Name:</strong> {product.name}</p>
        <p><strong>Color:</strong> {product.color}</p>
        <p><strong>Price:</strong> {product.price}</p>
      </div>
    </div>
  );
}

export default Task21;
