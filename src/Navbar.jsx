import React from 'react'
import { Link } from 'react-router-dom'
import "./nav.css"

export default function Navbar() {
  function handleLogout(){
    localStorage.removeItem("token");
    alert("Logout successful");
  }
  return (
    <div className='nav-section'>
      <Link to="/">Home</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/about">About</Link>
      <Link to="/add-doctor">Add Doctor</Link>
      <Link to="/Login">Login</Link>
      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  )
}