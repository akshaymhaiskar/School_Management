import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import "./Footer.css";

const quickLinkMap = {
  "/": "#home",
  "/about": "#about",
  "/fees": "#fees",
  "/offerings": "#fees",
  "/highlights": "#highlights",
  "/achievements": "#achievements",
  "/testimonials": "#testimonials",
  "/enquire": "/enquire",
};

const Footer = ({ footer, brand }) => {
  const quickLinks = footer?.quickLinks || [];
  const contact = footer?.contact || {};
  const socialLinks = footer?.socialLinks || {};

  return (
    <footer className="footer text-white pt-5 pb-3">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 col-md-6 mb-4">
            <h5 className="fw-bold">{brand?.schoolName || "Sagveek School"}</h5>
            <p>
              {footer?.description ||
                "Providing quality education and shaping young minds for a better future."}
            </p>

            <div className="social-icons mt-3">
              <a href={socialLinks.facebook || "#"} className="icon facebook" target="_blank" rel="noreferrer">
                <FaFacebookF />
              </a>
              <a href={socialLinks.instagram || "#"} className="icon instagram" target="_blank" rel="noreferrer">
                <FaInstagram />
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6 mb-4">
            <h6 className="fw-bold">Quick Links</h6>
            <ul className="list-unstyled">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <a href={quickLinkMap[link.path] || "#home"} className="footer-link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-3 col-md-6 mb-4">
            <h6 className="fw-bold">Facilities</h6>
            <ul className="list-unstyled">
              <li>Library</li>
              <li>Sports Ground</li>
              <li>Computer Lab</li>
              <li>Transport</li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6 mb-4">
            <h6 className="fw-bold">Contact Us</h6>
            <p className="mb-1">Pune: {contact.address || "Pune, Maharashtra"}</p>
            <p className="mb-1">Phone: {contact.phone || "+91 9876543210"}</p>
            <p className="mb-1">Email: {contact.email || "info@sagveekschool.com"}</p>
          </div>
        </div>

        <hr className="border-light" />

        <div className="text-center">
          <p className="mb-0">
            Copyright {new Date().getFullYear()} {brand?.schoolName || "Sagveek School"}. All
            Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
