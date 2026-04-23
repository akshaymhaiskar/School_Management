import React, { useState } from "react";
import logo from "../assets/logo.png";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import "./Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Fee Structure", href: "#fees" },
    { label: "Highlights", href: "#highlights" },
    { label: "Achievements", href: "#achievements" },
    { label: "Testimonials", href: "#testimonials" },
  ];

  return (
    <div className="header-container">
      <header className="header">

        {/* Logo */}
        <a href={location.pathname === "/" ? "#home" : "/#home"} className="logo">
          <img src={logo} alt="Logo" />
        </a>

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

          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={location.pathname === "/" ? item.href : `/${item.href}`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}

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
