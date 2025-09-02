import React, { useState, useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Task23() {
  // Controlled input (React manages value)
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [errors, setErrors] = useState({});

  // Uncontrolled input (DOM manages value)
  const messageRef = useRef();

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Validate and submit
  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email.includes("@")) newErrors.email = "Email must be valid";
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert(
        `Form Submitted ✅\nName: ${formData.name}\nEmail: ${formData.email}\nMessage: ${messageRef.current.value}`
      );
    }
  };

  return (
    <div>
      {/* Header */}
      <nav className="navbar navbar-dark bg-primary">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">Task 23 - Practice Page</span>
        </div>
      </nav>

      <div className="container mt-4">
        {/* Cards */}
        <h3>Cards</h3>
        <div className="row">
          {["React", "Bootstrap", "JavaScript"].map((title, index) => (
            <div className="col-md-4 mb-3" key={index}>
              <div className="card">
                <img
                  src={`https://picsum.photos/400/200?random=${index}`}
                  className="card-img-top"
                  alt={title}
                />
                <div className="card-body">
                  <h5 className="card-title">{title}</h5>
                  <p className="card-text">
                    This is a simple card about {title}.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Accordion */}
        <h3 className="mt-4">Accordion</h3>
        <div className="accordion" id="accordionExample">
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingOne">
              <button
                className="accordion-button"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseOne"
              >
                What is React?
              </button>
            </h2>
            <div
              id="collapseOne"
              className="accordion-collapse collapse show"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body">
                React is a library for building user interfaces.
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingTwo">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseTwo"
              >
                What is Bootstrap?
              </button>
            </h2>
            <div
              id="collapseTwo"
              className="accordion-collapse collapse"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body">
                Bootstrap is a framework for building responsive websites.
              </div>
            </div>
          </div>
        </div>

        {/* Carousel */}
        <h3 className="mt-4">Carousel</h3>
        <div
          id="carouselExample"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">
            {[1, 2, 3].map((id, idx) => (
              <div
                className={`carousel-item ${idx === 0 ? "active" : ""}`}
                key={id}
              >
                <img
                  src={`https://picsum.photos/800/400?random=${id}`}
                  className="d-block w-100"
                  alt="carousel"
                />
              </div>
            ))}
          </div>
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExample"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon"></span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExample"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon"></span>
          </button>
        </div>

        {/* Form */}
        <h3 className="mt-4">Form Example</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`form-control ${errors.name ? "is-invalid" : ""}`}
            />
            {errors.name && (
              <div className="invalid-feedback">{errors.name}</div>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
            />
            {errors.email && (
              <div className="invalid-feedback">{errors.email}</div>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label">Message (Uncontrolled)</label>
            <input type="text" ref={messageRef} className="form-control" />
          </div>

          <button type="submit" className="btn btn-primary">
            Submit
          </button>
        </form>
      </div>

      {/* Footer */}
      <footer className="bg-primary text-white text-center p-3 mt-4">
        © 2025 React Practice Page
      </footer>
    </div>
  );
}

export default Task23;
