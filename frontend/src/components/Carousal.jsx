import React, { useMemo, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./Carousal.css";

const fallbackData = [
  {
    title: "Pre-Primary",
    subtitle: "Nursery, LKG & UKG",
    image:
      "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1200&q=80",
    buttonText: "GET FEE STRUCTURE",
  },
  {
    title: "Primary",
    subtitle: "Grade 1 to Grade 5",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
    buttonText: "GET FEE STRUCTURE",
  },
  {
    title: "Secondary",
    subtitle: "Grade 6 to Grade 8",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
    buttonText: "GET FEE STRUCTURE",
  },
];

const Carousel = ({ programs }) => {
  const data = useMemo(
    () =>
      programs?.length
        ? programs.map((item) => ({
            title: item.title,
            subtitle: item.subtitle,
            image: item.image,
            buttonText: item.buttonText,
            fees: item.feeStructure,
          }))
        : fallbackData,
    [programs]
  );

  const [index, setIndex] = useState(1);

  const prev = () => {
    setIndex((prevIndex) => (prevIndex === 0 ? data.length - 1 : prevIndex - 1));
  };

  const next = () => {
    setIndex((prevIndex) => (prevIndex + 1) % data.length);
  };

  return (
    <div>
      <div className="text-center ">
        <h2 className="fw-bold main-title">Academics and Curriculum</h2>
        <p className="text-muted">Shaping young minds to explore, express & experience</p>
      </div>

      <div className="carousel-container">
        <button className="arrow left" onClick={prev}>
          <FaChevronLeft />
        </button>

        <div className="carousel-wrapper">
          {data.map((item, i) => {
            let position = i - index;

            if (position < -1) position = 1;
            if (position > 1) position = -1;

            return (
              <div key={item.title} className={`slider-card pos-${position}`}>
                <img src={item.image} alt={item.title} />
                <div className="card-body">
                  <h5>{item.title}</h5>
                  <p>{item.subtitle}</p>
                  {item.fees ? (
                    <div className="fee-details">
                      <p className="small mb-1">
                        Admission: Rs. {item.fees.admissionFee.toLocaleString()}
                      </p>
                      <p className="small mb-1">
                        Annual: Rs. {item.fees.annualFee.toLocaleString()}
                      </p>
                      <p className="small mb-3">
                        Tuition: Rs. {item.fees.tuitionFee.toLocaleString()}
                      </p>
                    </div>
                  ) : null}
                  <button className="btn btn-primary fee-button">{item.buttonText}</button>
                </div>
              </div>
            );
          })}
        </div>

        <button className="arrow right" onClick={next}>
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
};

export default Carousel;
