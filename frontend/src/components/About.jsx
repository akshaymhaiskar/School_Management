import React from "react";
import defaultSchoolImg from "../assets/school.jpg";

function About({ about }) {
  const paragraphs = about?.paragraphs || [];

  return (
    <div className="container py-5">
      <div className="row align-items-center">
        <div className="col-lg-7">
          <h1 className="fw-bold text-primary mb-3">
            {about?.heading || "Sagveek School, Pune"}
          </h1>

          <p className="fw-semibold">
            {about?.lead || "Every great future begins with a STRONG FOUNDATION."}
          </p>

          {paragraphs.map((paragraph, index) => (
            <p className="text-muted" key={index}>
              {paragraph}
            </p>
          ))}
        </div>

        <div className="col-lg-5 text-center">
          <img
            src={about?.image || defaultSchoolImg}
            alt={about?.heading || "Sagveek School"}
            className="img-fluid rounded-4 shadow"
          />
        </div>
      </div>
    </div>
  );
}

export default About;
