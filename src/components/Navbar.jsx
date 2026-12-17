import React, { useState } from "react";
import "./Navbar.css";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      <h2 className="logo">Adarsh Tiwari</h2>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>

        <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>

        <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>

        <li><a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a></li>

        <li><a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a></li>

       <li><a href="#certificates" onClick={() => setMenuOpen(false)}>Certificates</a></li>

        <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>


      </ul>

    </nav>
  );
}

export default Navbar;
