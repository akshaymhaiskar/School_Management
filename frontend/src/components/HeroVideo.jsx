import React, { useRef, useState } from "react";
import video from "../assets/herovideo.mp4";
import "./HeroVideo.css";
import { FaVolumeMute, FaVolumeUp } from "react-icons/fa";

const HeroVideo = ({ hero }) => {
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
      <video ref={videoRef} className="hero-video" autoPlay muted loop playsInline>
        <source src={video} type="video/mp4" />
      </video>

      <div className="hero-overlay"></div>

      <div className="hero-content">
        <h1 className="hero-title">
          {hero?.title || "Empowering Young Minds for a Brighter Future"}
        </h1>

        {hero?.subtitle ? <p className="text-white mb-4">{hero.subtitle}</p> : null}

        <button className="know-more-btn" onClick={handleKnowMore}>
          {hero?.ctaLabel || "Know More"}
        </button>
      </div>

      <button className="mute-btn" onClick={handleMuteToggle}>
        {isMuted ? <FaVolumeMute size={18} /> : <FaVolumeUp size={18} />}
      </button>
    </div>
  );
};

export default HeroVideo;
