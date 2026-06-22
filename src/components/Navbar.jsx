import React from "react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">WorkshopHub</div>
      <ul className="nav-links">
        <li>Home</li>
        <li>Register</li>
        <li>Participants</li>
        <li>Contact</li>
      </ul>
    </nav>
  );
}

export default Navbar;