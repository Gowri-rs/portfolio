import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import AboutMe from "./components/AboutMe";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Hero from "./components/Hero";

const App = () => {
  return (
    <>
      <Navbar />
      <Hero/>

      {/* <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/contact" element={<Contact />} />
      </Routes> */}
    </>
  );
};

export default App;