import React from "react";
import "./SchoolHighlights.css";

const highlights = [
  {
    title: "Experienced Faculty",
    desc: "Highly qualified and dedicated teachers for all subjects.",
  },
  {
    title: "Modern Infrastructure",
    desc: "Smart classrooms, labs, and library facilities.",
  },
  {
    title: "Sports & Activities",
    desc: "Focus on physical fitness and extracurricular activities.",
  },
  {
    title: "Safe Environment",
    desc: "CCTV surveillance and secure campus.",
  },
];

const events = [
  {
    name: "Annual Day Celebration",
    date: "15 Jan 2026",
    desc: "Cultural performances and prize distribution.",
  },
  {
    name: "Science Exhibition",
    date: "10 Feb 2026",
    desc: "Students showcase innovative science projects.",
  },
  {
    name: "Sports Day",
    date: "25 Feb 2026",
    desc: "Track & field events and team competitions.",
  },
  {
    name: "Parent-Teacher Meeting",
    date: "5 Mar 2026",
    desc: "Discussion on student performance.",
  },
];

const SchoolHighlights = () => {
  return (
    <section className="school-section">
      
      {/* Highlights */}
      <div className="highlights">
        <h2>School Highlights</h2>
        <div className="highlight-cards">
          {highlights.map((item, index) => (
            <div key={index} className="card">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Events */}
      <div className="events">
        <h2>Upcoming Events</h2>
        <div className="event-list">
          {events.map((event, index) => (
            <div key={index} className="event-card">
              <h3>{event.name}</h3>
              <span className="date">{event.date}</span>
              <p>{event.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default SchoolHighlights;