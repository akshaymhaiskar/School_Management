import React, { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./Carousal.css";

const data = [
  {
    title: "Pre-Primary",
    desc: "Nursery, LKG & UKG",
    img: "https://images.unsplash.com/photo-1588072432836-e10032774350", // classroom kids
    btn: "GET FEE STRUCTURE"
  },
  {
    title: "Primary",
    desc: "Grade 1 to Grade 5",
    img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644", // student portrait
    btn: "GET FEE STRUCTURE"
  },
  {
    title: "Secondary",
    desc: "Grade 6 to Grade 8",
    img: "https://images.unsplash.com/photo-1509062522246-3755977927d7", // school students
    btn: "GET FEE STRUCTURE"
  }
];

const Carousel = () => {
  const [index, setIndex] = useState(1);

  const prev = () => {
    setIndex((prev) => (prev === 0 ? data.length - 1 : prev - 1));
  };

  const next = () => {
    setIndex((prev) => (prev + 1) % data.length);
  };

  return (
    <div>
      <div className="text-center ">
        <h2 className="fw-bold main-title">Academics and Curriculum</h2>
        <p className="text-muted">
          Shaping young minds to explore, express & experience
        </p>
      </div>
    
    <div className="carousel-container">

      {/* Left Arrow */}
      <button className="arrow left" onClick={prev}>
        <FaChevronLeft />
      </button>

      {/* Cards */}
      <div className="carousel-wrapper">
        {data.map((item, i) => {
          let position = i - index;

          if (position < -1) position = 1;
          if (position > 1) position = -1;

          return (
            
            <div key={i} className={`slider-card pos-${position}`}>
              <img src={item.img} alt="" />
              <div className="card-body">
                <h5>{item.title}</h5>
                <p>{item.desc}</p>
                <button className="btn btn-primary">{item.btn}</button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Right Arrow */}
      <button className="arrow right" onClick={next}>
        <FaChevronRight />
      </button>

    </div>
    </div>
  );
};

export default Carousel;