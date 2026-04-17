import React, { useRef, useState } from "react";
import video from "../assets/herovideo.mp4";
import "./HeroVideo.css";
import { FaVolumeMute, FaVolumeUp } from "react-icons/fa";

const HeroVideo = () => {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  const handleMuteToggle = () => {
    const vid = videoRef.current;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const handleKnowMore = () => {
    const section = document.getElementById("about");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="hero-container">
      
      {/* Video */}
      <video
        ref={videoRef}
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src={video} type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="hero-overlay"></div>

      {/* Center Content */}
      <div className="hero-content">
        <h1 className="hero-title">
          Empowering Young Minds for a Brighter Future
        </h1>

        <button className="know-more-btn" onClick={handleKnowMore}>
          Know More
        </button>
      </div>

      {/* Mute Button */}
      <button className="mute-btn" onClick={handleMuteToggle}>
        {isMuted ? <FaVolumeMute size={18} /> : <FaVolumeUp size={18} />}
      </button>
    </div>
  );
};

export default HeroVideo;