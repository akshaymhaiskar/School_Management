import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Academics.css";

const academicsData = [
  {
    title: "Pre-Primary",
    subtitle: "Nursery, LKG & UKG",
    img: "https://images.unsplash.com/photo-1588072432836-e10032774350",
  },
  {
    title: "Primary",
    subtitle: "Grade 1 to Grade 5",
    img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e",
  },
  {
    title: "Secondary",
    subtitle: "Grade 6 to Grade 8",
    img: "https://images.unsplash.com/photo-1584697964403-7c2b0f9f0c66",
  },
];

const Academics = () => {
  return (
    <div className="container py-5">
      {/* Heading */}
      <div className="text-center mb-5">
        <h2 className="fw-bold main-title">Academics and Curriculum</h2>
        <p className="text-muted">
          Shaping young minds to explore, express & experience
        </p>
      </div>

      {/* Cards */}
      <div className="row g-4">
        {academicsData.map((item, index) => (
          <div key={index} className="col-lg-4 col-md-6 col-12">
            <div className="academic-card">
              <img src={item.img} alt={item.title} />

              <div className="overlay">
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
                <button className="btn gradient-btn">
                  GET FEE STRUCTURE
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Academics;