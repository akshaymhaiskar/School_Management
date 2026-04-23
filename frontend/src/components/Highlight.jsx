import React from "react";
import "./SchoolHighlights.css";

function formatEventDate(dateValue) {
  return new Date(dateValue).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const fallbackHighlights = [
  {
    title: "Experienced Faculty",
    description: "Highly qualified and dedicated teachers for all subjects.",
  },
  {
    title: "Modern Infrastructure",
    description: "Smart classrooms, labs, and library facilities.",
  },
  {
    title: "Sports & Activities",
    description: "Focus on physical fitness and extracurricular activities.",
  },
  {
    title: "Safe Environment",
    description: "CCTV surveillance and secure campus.",
  },
];

const fallbackEvents = [
  {
    name: "Annual Day Celebration",
    date: "2026-01-15T00:00:00.000Z",
    description: "Cultural performances and prize distribution.",
  },
  {
    name: "Science Exhibition",
    date: "2026-02-10T00:00:00.000Z",
    description: "Students showcase innovative science projects.",
  },
];

const SchoolHighlights = ({ highlights, events }) => {
  const items = highlights?.length ? highlights : fallbackHighlights;
  const eventItems = events?.length ? events : fallbackEvents;

  return (
    <section className="school-section">
      <div className="highlights">
        <h2>School Highlights</h2>
        <div className="highlight-cards">
          {items.map((item) => (
            <div key={item.title} className="card">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="events">
        <h2>Upcoming Events</h2>
        <div className="event-list">
          {eventItems.map((event) => (
            <div key={`${event.name}-${event.date}`} className="event-card">
              <h3>{event.name}</h3>
              <span className="date">{formatEventDate(event.date)}</span>
              <p>{event.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SchoolHighlights;
