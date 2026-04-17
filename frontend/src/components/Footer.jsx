import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer text-white pt-5 pb-3">
      <div className="container">
        <div className="row">

          {/* School Info */}
          <div className="col-lg-4 col-md-6 mb-4">
            <h5 className="fw-bold">Sagveek School</h5>
            <p>
              Providing quality education and shaping young minds for a better future.
            </p>

            {/* Social Icons */}
            <div className="social-icons mt-3">
              <a href="#" className="icon facebook">
                <FaFacebookF />
              </a>
              <a href="#" className="icon instagram">
                <FaInstagram />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6 mb-4">
            <h6 className="fw-bold">Quick Links</h6>
            <ul className="list-unstyled">
              <li><a href="/" className="footer-link">Home</a></li>
              <li><a href="/about" className="footer-link">About</a></li>
              <li><a href="/academics" className="footer-link">Academics</a></li>
              <li><a href="/contact" className="footer-link">Contact</a></li>
            </ul>
          </div>

          {/* Facilities */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h6 className="fw-bold">Facilities</h6>
            <ul className="list-unstyled">
              <li>Library</li>
              <li>Sports Ground</li>
              <li>Computer Lab</li>
              <li>Transport</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h6 className="fw-bold">Contact Us</h6>
            <p className="mb-1">📍 Pune, Maharashtra</p>
            <p className="mb-1">📞 +91 9876543210</p>
            <p className="mb-1">📧 info@sagveekschool.com</p>
          </div>

        </div>

        <hr className="border-light" />

        <div className="text-center">
          <p className="mb-0">
            © {new Date().getFullYear()} Sagveek School. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;