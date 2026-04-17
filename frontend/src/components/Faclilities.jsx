import React, { useState } from "react";
import "./Facilities.css";

import classroomImg from "../assets/classroom.jpg";
import labImg from "../assets/lab.jpg";
import libraryImg from "../assets/library.jpg";
import playgroundImg from "../assets/playground.jpg";
import cctvImg from "../assets/cctv.jpg";
import busImg from "../assets/bus.jpg";

const facilities = [
  {
    label: "Digital Classrooms",
    image: classroomImg,
    gallery: [classroomImg, labImg, libraryImg, classroomImg, classroomImg],
  },
  {
    label: "Equipped Laboratories",
    image: labImg,
    gallery: [labImg, labImg, labImg, labImg, labImg],
  },
  {
    label: "Stacked Library",
    image: libraryImg,
    gallery: [libraryImg, libraryImg, libraryImg, libraryImg, libraryImg],
  },
  {
    label: "Spacious Playground",
    image: playgroundImg,
    gallery: [playgroundImg, playgroundImg, playgroundImg, playgroundImg, playgroundImg],
  },
  {
    label: "CCTV Campus",
    image: cctvImg,
    gallery: [cctvImg, cctvImg, cctvImg, cctvImg, cctvImg],
  },
  {
    label: "Transport Facilities",
    image: busImg,
    gallery: [busImg, busImg, busImg, busImg, busImg],
  },
];

const Icon = () => (
  <svg width="26" height="26" fill="white">
    <path d="M20 2 L22.5 17.5 L38 20 L22.5 22.5 L20 38 L17.5 22.5 L2 20 L17.5 17.5 Z" />
  </svg>
);

export default function RadcliffeFacilities() {
  const [selectedFacility, setSelectedFacility] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0); // ✅ added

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
          {facilities.map((facility, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div
                className="facility-card"
                style={{
                  backgroundImage: `url(${facility.image})`,
                }}
                onClick={() => {
                  setSelectedFacility(facility);
                  setCurrentIndex(0); // ✅ reset on open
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

      {/* ✅ MODAL */}
     {selectedFacility && (
  <div
    className="custom-modal"
    onClick={() => setSelectedFacility(null)} // ✅ close on overlay click
  >
    <div
      className="modal-content"
      onClick={(e) => e.stopPropagation()} // ✅ prevent closing when clicking inside
    >
      {/* ✅ CLOSE BUTTON */}
      <button
        className="close-btn"
        onClick={() => setSelectedFacility(null)}
      >
        ×
      </button>

      <h3 className="modal-title">{selectedFacility.label}</h3>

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
          ❮
        </button>

        <img
          src={selectedFacility.gallery[currentIndex]}
          alt="facility"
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
          ❯
        </button>
      </div>
    </div>
  </div>
)}
    </div>
  );
}