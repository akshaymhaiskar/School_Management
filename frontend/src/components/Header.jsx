import React, { useState } from "react";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import "./Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="header-container" id="home">
      <header className="header">

        {/* Logo */}
        <Link to="/" className="logo">
          <img src={logo} alt="Logo" />
        </Link>

        {/* Hamburger */}
        <div className="menu-icon" onClick={() => setMenuOpen(true)}>
          <FaBars />
        </div>

        {/* HeaderOverlay */}
        {menuOpen && (
          <div className="HeaderOverlay" onClick={() => setMenuOpen(false)}></div>
        )}

        {/* Navigation Drawer */}
        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>

          {/* Close Button */}
          <div className="close-btn" onClick={() => setMenuOpen(false)}>
            <FaTimes />
          </div>

          <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
          <li><Link to="/about" onClick={() => setMenuOpen(false)}>About</Link></li>
          <li><Link to="/fees" onClick={() => setMenuOpen(false)}>Fee Structure</Link></li>
          <li><Link to="/highlights" onClick={() => setMenuOpen(false)}>Highlights</Link></li>
          <li><Link to="/achievements" onClick={() => setMenuOpen(false)}>Achievements</Link></li>
          <li><Link to="/testimonials" onClick={() => setMenuOpen(false)}>Testimonials</Link></li>

          {/* Mobile Button */}
          <li className="mobile-btn">
            <Link to="/enquire" onClick={() => setMenuOpen(false)}>
              <button className="btn btn-warning">ENQUIRE NOW</button>
            </Link>
          </li>
        </ul>

        {/* Desktop Button */}
        <div className="desktop-btn">
          <Link to="/enquire">
            <button className="btn btn-warning">ENQUIRE NOW</button>
          </Link>
        </div>

      </header>
    </div>
  );
};

export default Header;