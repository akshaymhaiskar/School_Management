import React, { useMemo, useState } from "react";
import "./Facilities.css";

import classroomImg from "../assets/classroom.jpg";
import labImg from "../assets/lab.jpg";
import libraryImg from "../assets/library.jpg";
import playgroundImg from "../assets/playground.jpg";
import cctvImg from "../assets/cctv.jpg";
import busImg from "../assets/bus.jpg";

const fallbackFacilities = [
  {
    label: "Digital Classrooms",
    description: "Interactive classrooms designed for engaging, technology-enabled learning.",
    image: classroomImg,
    gallery: [classroomImg, labImg, libraryImg],
  },
  {
    label: "Equipped Laboratories",
    description: "Labs that support hands-on science and technology exploration.",
    image: labImg,
    gallery: [labImg, classroomImg, libraryImg],
  },
  {
    label: "Stacked Library",
    description: "A reading-friendly library that grows vocabulary and imagination.",
    image: libraryImg,
    gallery: [libraryImg, classroomImg, labImg],
  },
  {
    label: "Spacious Playground",
    description: "Outdoor spaces that support fitness, play, and teamwork.",
    image: playgroundImg,
    gallery: [playgroundImg, busImg, cctvImg],
  },
  {
    label: "CCTV Campus",
    description: "A secure campus environment for students and families.",
    image: cctvImg,
    gallery: [cctvImg, classroomImg, busImg],
  },
  {
    label: "Transport Facilities",
    description: "Reliable transportation that makes the school day easier.",
    image: busImg,
    gallery: [busImg, playgroundImg, classroomImg],
  },
];

const Icon = () => (
  <svg width="26" height="26" fill="white" viewBox="0 0 40 40" aria-hidden="true">
    <path d="M20 2 L22.5 17.5 L38 20 L22.5 22.5 L20 38 L17.5 22.5 L2 20 L17.5 17.5 Z" />
  </svg>
);

export default function Facilities({ facilities }) {
  const normalizedFacilities = useMemo(
    () => (facilities?.length ? facilities : fallbackFacilities),
    [facilities]
  );
  const [selectedFacility, setSelectedFacility] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <div style={{ background: "#f4f6fb", padding: "60px 0" }}>
      <h2
        className="text-center mb-5"
        style={{
          fontWeight: "700",
          color: "#1a237e",
        }}
      >
        Our Facilities
      </h2>

      <div className="container">
        <div className="row g-4">
          {normalizedFacilities.map((facility) => (
            <div className="col-md-6 col-lg-4" key={facility.label}>
              <div
                className="facility-card"
                style={{
                  backgroundImage: `url(${facility.image})`,
                }}
                onClick={() => {
                  setSelectedFacility(facility);
                  setCurrentIndex(0);
                }}
              >
                <div className="overlay">
                  <div className="icon">
                    <Icon />
                  </div>
                  <h5>{facility.label}</h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedFacility && (
        <div className="custom-modal" onClick={() => setSelectedFacility(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedFacility(null)}>
              x
            </button>

            <h3 className="modal-title">{selectedFacility.label}</h3>
            <p className="text-center text-muted">{selectedFacility.description}</p>

            <div className="carousel">
              <button
                className="carousel-nav left"
                onClick={() =>
                  setCurrentIndex(
                    currentIndex === 0
                      ? selectedFacility.gallery.length - 1
                      : currentIndex - 1
                  )
                }
              >
                {"<"}
              </button>

              <img
                src={selectedFacility.gallery[currentIndex]}
                alt={selectedFacility.label}
                className="carousel-img"
              />

              <button
                className="carousel-nav right"
                onClick={() =>
                  setCurrentIndex(
                    currentIndex === selectedFacility.gallery.length - 1
                      ? 0
                      : currentIndex + 1
                  )
                }
              >
                {">"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
