import React from "react";
import aboutImg from "../../assets/images/about.jpg";
import "../../styles/HomePage/About.css";
import "../../styles/Common_css/Button.css";


import {
  FaCheck,
  FaPlay,
  FaChevronUp
} from "react-icons/fa";

const About = () => {

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      <section className="about">

        <div className="about-container">

          <div className="about-left">

            <div className="about-image-wrap">

              <img
                src={aboutImg}
                alt="about"
                className="about-image"
              />

              <div className="video-btn-wrap">

                <div className="video-btn">

                  <span className="ripple"></span>

                  <FaPlay />

                </div>

              </div>

            </div>

          </div>

          <div className="about-right">


            <div className="about-subtitle">

              <span>ABOUT US</span>

              <div className="about-line"></div>

            </div>

            <h2>
              Construction For <br />
              Commercial
            </h2>

            <p className="about-desc">
              Construction is a general term meaning the art and
              science to form objects systems organizations, and
              comes from Latin construction and Old French
              construction. To construct is the verb:
            </p>

            <div className="about-quote">
              It is a long established fact that a reader will be
              distracted by the readable content
            </div>

            <div className="about-list">

              <div className="about-list-item">
                <span><FaCheck /></span>
                <p>Interior Design Package</p>
              </div>

              <div className="about-list-item">
                <span><FaCheck /></span>
                <p>Renovaion Of Commercial Office</p>
              </div>

              <div className="about-list-item">
                <span><FaCheck /></span>
                <p>Reparing Of Residentail Roof</p>
              </div>

            </div>
         <button
  className="thm-btn"
  data-text="Discover More +"
>
  Discover More
</button>

          </div>

        </div>

      </section>
    </>
  );
};

export default About;