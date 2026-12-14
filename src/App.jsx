import "./App.css";
import Navbar from "./component/Navbar";
import HeroSection from "./component/HeroSection";
import Footer from "./component/Footer";
import About from "./component/About";
import Project from "./component/Project";
import Skills from "./component/Skills";
import Contact from "./component/Contact";
import PrivacyPolicy from "./component/PrivacyPolicy";
import Terms from "./component/Terms";
import DetProject from "./component/DetProject";
import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";

function App() {
  const [mode, setMode] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  useEffect(() => {
    localStorage.setItem("theme", mode);
  }, [mode]);

  const toggleMode = () => {
    setMode(mode === "dark" ? "light" : "dark");
  };
  function ScrollHandler() {
  const location = useLocation();

  useEffect(() => {
    const id = location.pathname.replace("/", "");
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location]);

  return null;
}
const landingPage = (
    <>
      <HeroSection mode={mode} />
      <About mode={mode} />
      <Skills mode={mode} />
      <Project mode={mode} />
    </>
  );
  let appOneClasses = mode === "dark" ? "bg-stone-950 text-stone-100" : "bg-stone-50 text-stone-900";

  return (
    <BrowserRouter>
      <ScrollHandler />
      <div id="home" className={`min-h-screen flex flex-col transition-colors duration-300 ${appOneClasses}`}>
        <Navbar mode={mode} togglemode={toggleMode} />
        <main className="flex-1">
         <Routes>
            <Route path="/" element={landingPage} />
            <Route path="/about" element={landingPage} />
            <Route path="/skills" element={landingPage} />
            <Route path="/projects" element={landingPage} />
            <Route path="/detailed-project/:id" element={<DetProject mode={mode} />} />
            <Route path="/detailed-project" element={<Navigate to="/projects" replace />} />
            <Route path ="/contact" element ={<Contact mode = {mode}/>}/>
            <Route path="/privacy" element={<PrivacyPolicy mode={mode} />} />
            <Route path="/terms" element={<Terms mode={mode} />} />
          </Routes>
        </main>
        <Footer mode={mode} />
      </div>
    </BrowserRouter>
  );
}

export default App;