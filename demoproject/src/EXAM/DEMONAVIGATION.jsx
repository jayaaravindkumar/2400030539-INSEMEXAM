// src/exam/DemoNavigation.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./home.jsx";
import About from "./about.jsx/index.js";
import Contact from "./Contact";
import StudentForm from "./studentform.jsx/index.js";
import NotFound from "./NotFound";
import "./exam.css";

const DemoNavigation = () => {
  return (
    <Router>
      <nav className="navbar">
        <h2 className="logo">Demo Navigation</h2>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/studentform">Student Form</Link></li>
        </ul>
      </nav>

      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/studentform" element={<StudentForm />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
};

export default DemoNavigation;
