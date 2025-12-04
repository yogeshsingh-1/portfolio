import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
const Navbar = () => {
  return (
    <div className="nav">
      <div className="logo">SHEHAN</div>
      <div className="nav-item">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/resume">Resume</Link>
        <Link to="/service">Services</Link>
        <Link to="/service">Skills</Link>
        <Link to="/service">Projects</Link>
        <Link to="/service">My Blog</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </div>
  );
};

export default Navbar;
