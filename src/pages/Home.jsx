import React from "react";
import "./home.css";
const Home = () => {
  return (
    <div className="home">
      <div className="content">
        <p>Hello</p>
        <h1>
          I'm{" "}
          <span>
            Shasika <br />
            Shehan
          </span>
        </h1>
        <h3>FullStack Web Developer</h3>
        <div className="btn">
          <button className="btn1">Hire Me</button>
          <button className="btn2">My Works</button>
        </div>
      </div>
      <div className="image"></div>
    </div>
  );
};

export default Home;
