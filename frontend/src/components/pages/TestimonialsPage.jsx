import React from "react";

function renderStars(rating) {
  return "★".repeat(rating) + "☆".repeat(5 - rating);
}

const TestimonialsPage = ({ testimonials = [] }) => {
  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold text-primary">Parent Testimonials</h1>
        <p className="text-muted">
          Families trust us for strong academics, care, and meaningful student growth.
        </p>
      </div>

      <div className="row g-4">
        {testimonials.map((item) => (
          <div className="col-md-6 col-lg-4" key={item._id || item.name}>
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <p className="text-warning fs-5">{renderStars(item.rating || 5)}</p>
                <p className="text-muted">{item.message}</p>
                <h5 className="mb-1">{item.name}</h5>
                <small className="text-secondary">{item.role}</small>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsPage;
