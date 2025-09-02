import React, { useState, useEffect } from "react";

function Task24() {
  // Signup form state
  const [signupData, setSignupData] = useState({
    name: "",
    age: "",
    dob: "",
    contact: "",
    email: "",
    password: "",
  });
  const [signupErrors, setSignupErrors] = useState({});
  const [signupSubmitted, setSignupSubmitted] = useState(false);

  // Login form state
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });
  const [loginErrors, setLoginErrors] = useState({});
  const [loginSubmittedData, setLoginSubmittedData] = useState(null);

  // Signup form validation
  const validateSignup = () => {
    const errors = {};
    if (!signupData.name.trim()) {
      errors.name = "Name is required";
    } else if (signupData.name.trim().length < 3) {
      errors.name = "Name must be at least 3 characters";
    }

    if (!signupData.age) {
      errors.age = "Age is required";
    } else if (isNaN(signupData.age) || signupData.age < 1 || signupData.age > 120) {
      errors.age = "Age must be between 1 and 120";
    }

    if (!signupData.dob) {
      errors.dob = "Date of Birth is required";
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!signupData.contact) {
      errors.contact = "Contact is required";
    } else if (!phoneRegex.test(signupData.contact)) {
      errors.contact = "Contact must be a valid 10-digit number";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!signupData.email) {
      errors.email = "Email is required";
    } else if (!emailRegex.test(signupData.email)) {
      errors.email = "Email is invalid";
    }

    if (!signupData.password) {
      errors.password = "Password is required";
    } else if (signupData.password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }

    return errors;
  };

  // Login form validation
  const validateLogin = () => {
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!loginData.email) {
      errors.email = "Email is required";
    } else if (!emailRegex.test(loginData.email)) {
      errors.email = "Email is invalid";
    }

    if (!loginData.password) {
      errors.password = "Password is required";
    } else if (loginData.password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }

    return errors;
  };

  // Handle signup form input changes
  const handleSignupChange = (e) => {
    setSignupData({ ...signupData, [e.target.name]: e.target.value });
    setSignupErrors({ ...signupErrors, [e.target.name]: "" });
  };

  // Handle login form input changes
  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
    setLoginErrors({ ...loginErrors, [e.target.name]: "" });
  };

  // Handle signup form submit
  const handleSignupSubmit = (e) => {
    e.preventDefault();
    const errors = validateSignup();
    setSignupErrors(errors);
    if (Object.keys(errors).length === 0) {
      setSignupSubmitted(true);
      setSignupData({
        name: "",
        age: "",
        dob: "",
        contact: "",
        email: "",
        password: "",
      });
    } else {
      setSignupSubmitted(false);
    }
  };

  // Handle login form submit
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const errors = validateLogin();
    setLoginErrors(errors);
    if (Object.keys(errors).length === 0) {
      setLoginSubmittedData(loginData);
      setLoginData({ email: "", password: "" });
    } else {
      setLoginSubmittedData(null);
    }
  };

  // useEffect example: log signup data changes
  useEffect(() => {
    console.log("Signup data changed:", signupData);
  }, [signupData]);

  // useEffect example: log login data changes
  useEffect(() => {
    console.log("Login data changed:", loginData);
  }, [loginData]);

  return (
    <div style={{ maxWidth: 600, margin: "auto", padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h2>Signup Form</h2>
      <form onSubmit={handleSignupSubmit} noValidate>
        {[
          { label: "Name", name: "name", type: "text" },
          { label: "Age", name: "age", type: "number" },
          { label: "Date of Birth", name: "dob", type: "date" },
          { label: "Contact", name: "contact", type: "tel" },
          { label: "Email", name: "email", type: "email" },
          { label: "Password", name: "password", type: "password" },
        ].map(({ label, name, type }) => (
          <div key={name} style={{ marginBottom: 15 }}>
            <label htmlFor={`signup-${name}`} style={{ display: "block", marginBottom: 5 }}>
              {label}:
            </label>
            <input
              id={`signup-${name}`}
              name={name}
              type={type}
              value={signupData[name]}
              onChange={handleSignupChange}
              style={{ width: "100%", padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
            />
            {signupErrors[name] && (
              <small style={{ color: "red" }}>{signupErrors[name]}</small>
            )}
          </div>
        ))}
        <button
          type="submit"
          style={{
            backgroundColor: "#462295ff",
            color: "white",
            padding: "10px 15px",
            border: "none",
            borderRadius: 5,
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Signup
        </button>
      </form>
      {signupSubmitted && (
        <p style={{ color: "green", marginTop: 15, fontWeight: "bold" }}>
          Form is submitted
        </p>
      )}

      <hr style={{ margin: "40px 0" }} />

      <h2>Login Form</h2>
      <form onSubmit={handleLoginSubmit} noValidate>
        <div style={{ marginBottom: 15 }}>
          <label htmlFor="login-email" style={{ display: "block", marginBottom: 5 }}>
            Email:
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            value={loginData.email}
            onChange={handleLoginChange}
            style={{ width: "100%", padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
          />
          {loginErrors.email && <small style={{ color: "red" }}>{loginErrors.email}</small>}
        </div>

        <div style={{ marginBottom: 15 }}>
          <label htmlFor="login-password" style={{ display: "block", marginBottom: 5 }}>
            Password:
          </label>
          <input
            id="login-password"
            name="password"
            type="password"
            value={loginData.password}
            onChange={handleLoginChange}
            style={{ width: "100%", padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
          />
          {loginErrors.password && (
            <small style={{ color: "red" }}>{loginErrors.password}</small>
          )}
        </div>

        <button
          type="submit"
          style={{
            backgroundColor: "#007bff",
            color: "white",
            padding: "10px 15px",
            border: "none",
            borderRadius: 5,
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Login
        </button>
      </form>

      {loginSubmittedData && (
        <div
          style={{
            marginTop: 30,
            padding: 15,
            backgroundColor: "#e9f7ef",
            borderRadius: 5,
          }}
        >
          <h3>Submitted Login Data:</h3>
          <p>
            <strong>Email:</strong> {loginSubmittedData.email}
          </p>
          <p>
            <strong>Password:</strong> {loginSubmittedData.password}
          </p>
        </div>
      )}
    </div>
  );
}

export default Task24;
