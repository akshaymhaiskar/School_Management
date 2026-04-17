import React from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import About from "./components/About";
import Carousel from "./components/Carousal";
import HeroVideo from "./components/HeroVideo";
import Academics from "./components/Academics";
import Faclilities from "./components/Faclilities";
import Footer from "./components/Footer";
import SchoolHighlights from "./components/Highlight";  

const Offerings = () => <h1>Offerings Page</h1>;
const Highlights = () => <h1>Highlights Page</h1>;
const Achievements = () => <h1>Achievements Page</h1>;
const Testimonials = () => <h1>Testimonials Page</h1>;
const Enquire = () => <h1>Enquire Page</h1>;

const Home = () => {
  return (
    <>
      <HeroVideo />
      <About />
      <Carousel />
      <Faclilities />
      <SchoolHighlights />
      <Footer />
    </>
  );
};

const App = () => {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/offerings" element={<Offerings />} />
        <Route path="/fees" element={<Carousel />} />
        <Route path="/highlights" element={<Highlights />} />
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/enquire" element={<Enquire />} />
      </Routes>
    </>
  );
}; 

export default App;