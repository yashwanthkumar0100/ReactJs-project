import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <div className='nomove'>
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container">
        {/* You can add a brand/logo here if you want */}
        <Link className="navbar-brand" to="/">MyApp</Link>

        {/* Toggle button for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto gap-3">
            <li className="nav-item">
              <Link className="nav-link" to="/Task21">Task21</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/Products">Products</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/Task22">Task22</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/Home">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/Task23">Task23</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/Task24">Task24</Link>
            </li>
         
          </ul>
        </div>
      </div>
    </nav>
    </div>
  )
}

export default Header
