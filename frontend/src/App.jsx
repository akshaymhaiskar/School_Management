import React from "react";
import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import About from "./components/About";
import Carousel from "./components/Carousal";
import HeroVideo from "./components/HeroVideo";
import Facilities from "./components/Faclilities";
import Footer from "./components/Footer";
import SchoolHighlights from "./components/Highlight";
import TestimonialsPage from "./components/pages/TestimonialsPage";
import EnquirePage from "./components/pages/EnquirePage";
import { useApi } from "./hooks/useApi";
import { getSiteContent } from "./api/schoolApi";

const AchievementsSection = ({ siteData }) => (
  <section className="container py-5">
    <div className="text-center mb-5">
      <h1 className="fw-bold text-primary">Why Families Choose Sagveek</h1>
      <p className="text-muted">
        Strong academic stages, secure infrastructure, and a student-first campus experience.
      </p>
    </div>
    <div className="row g-4">
      {(siteData?.academics || []).map((program) => (
        <div className="col-md-6 col-lg-4" key={program._id || program.title}>
          <div className="card shadow-sm border-0 h-100">
            <img
              src={program.image}
              alt={program.title}
              className="card-img-top"
              style={{ height: 220, objectFit: "cover" }}
            />
            <div className="card-body">
              <h5>{program.title}</h5>
              <p className="text-muted">{program.summary}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
    <Footer footer={siteData?.footer} brand={siteData?.brand} />
  </section>
);

const HomePage = ({ siteData }) => (
  <>
    <main>
      <section id="home">
        <HeroVideo hero={siteData?.hero} />
      </section>
      <section id="about">
        <About about={siteData?.about} />
      </section>
      <section id="fees" className="py-4">
        <Carousel programs={siteData?.academics} />
      </section>
      <section id="facilities">
        <Facilities facilities={siteData?.facilities} />
      </section>
      <section id="highlights">
        <SchoolHighlights highlights={siteData?.highlights} events={siteData?.events} />
      </section>
      <section id="achievements">
        <AchievementsSection siteData={siteData} />
      </section>
      <section id="testimonials">
        <TestimonialsPage testimonials={siteData?.testimonials || []} />
      </section>
    </main>
    <Footer footer={siteData?.footer} brand={siteData?.brand} />
  </>
);

const EnquirePageLayout = ({ siteData }) => (
  <>
    <main>
      <section id="enquire">
        <EnquirePage />
      </section>
    </main>
    <Footer footer={siteData?.footer} brand={siteData?.brand} />
  </>
);

const App = () => {
  const { data: siteData } = useApi(getSiteContent);

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage siteData={siteData} />} />
        <Route path="/enquire" element={<EnquirePageLayout siteData={siteData} />} />
      </Routes>
    </>
  );
};

export default App;
