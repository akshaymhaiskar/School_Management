import React from "react";
import schoolImg from "../assets/school.jpg"; // your image path
import { NavLink } from "react-router-dom";

function About() {
  return (
    <div className="container py-5" id="about">
      <div className="row align-items-center">

        {/* Left Content */}
        <div className="col-lg-7">
          <h1 className="fw-bold text-primary mb-3">
            Sagveek School, Pune
          </h1>

          <p className="fw-semibold">
            Every great future begins with a <span className="text-danger">STRONG FOUNDATION.</span>
          </p>

          <p className="text-muted">
            Sagveek School, Pune is committed to nurturing young minds through
            quality education, innovation, and holistic development. Our campus
            provides a dynamic learning environment where students are encouraged
            to explore, grow, and excel in academics as well as co-curricular activities.
          </p>

          <p className="text-muted">
            We focus on building strong academic fundamentals while integrating
            modern teaching methods, digital learning, and skill-based education.
            With well-equipped classrooms, sports facilities, and creative programs,
            Sagveek School ensures that every child develops confidence,
            discipline, and a passion for lifelong learning.
          </p>
        </div>

        {/* Right Image */}
        <div className="col-lg-5 text-center">
          <img
            src={schoolImg}
            alt="Sagveek School"
            className="img-fluid rounded-4 shadow"
          />
        </div>

      </div>
    </div>
  );
}

export default About;