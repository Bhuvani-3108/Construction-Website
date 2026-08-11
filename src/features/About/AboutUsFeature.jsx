
import "../../styles/AboutPage/AboutUsFeature.css";
import React, { useState, useEffect } from "react";

import bgImage from "../../assets/images/AboutPages/AboutFeature/about-feature-bg.jpg";
import missionImg from "../../assets/images/AboutPages/AboutFeature/about-mission.jpg";
import visionImg from "../../assets/images/AboutPages/AboutFeature/about-vision.jpg";
import growthGraph from "../../assets/images/AboutPages/AboutFeature/about-graph.png";

const tabs = [
  {
    id: "history",
    title: "Our History",
  },
  {
    id: "growth",
    title: "Our Growth",
  },
  {
    id: "mission",
    title: "Our Mission",
  },
  {
    id: "vision",
    title: "Our Vision",
  },
];

const AboutUsFeature = () => {
const [activeTab, setActiveTab] = useState("history");
const [visibleTab, setVisibleTab] = useState("history");
const handleTabChange = (tabId) => {
  setVisibleTab("");

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      setActiveTab(tabId);
      setVisibleTab(tabId);
    });
  });
};

  return (
    <section
      className={`aboutus-feature-three-sec ${
        activeTab === "history"
          ? "history-active"
          : activeTab === "growth"
          ? "growth-active"
          : ""
      }`}
    >
      <div
        className="aboutus-feature-three__bg"
        style={{
          backgroundImage: `url(${bgImage})`,
        }}
      ></div>

      <div className="aboutus-feature-three-container">
        <div className="aboutus-feature-three__title">
          <div className="aboutus-feature-three__sub-title">
            <h6>MORE ABOUT US</h6>
            <div className="aboutus-line"></div>
          </div>

          <h2>
            We Construction Design
            <br />
            Consistency
          </h2>

          <p>
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur.
          </p>
        </div>

        <div className="aboutus-feature-three__tab">
          <div className="aboutus-feature-three__tab-button">
            <div className="aboutus-tab-buttons">
              {tabs.map((tab) => (
                <div
                  key={tab.id}
                  className={`aboutus-tab-btn ${
                    activeTab === tab.id ? "active-btn" : ""
                  }`}
onClick={() => handleTabChange(tab.id)}                >
                  <h3>{tab.title}</h3>
                </div>
              ))}
            </div>
          </div>

          <div className="aboutus-tabs-content">
            <div
              className={`aboutus-tab ${
visibleTab === "history" ? "active-tab" : ""              }`}
            >
              <div className="aboutus-history-grid">
                <div className="aboutus-history-single">
                  <div className="aboutus-history-text">
                    <h2>HISTORY</h2>
                  </div>

                  <div className="aboutus-date-box">
                    <h2>2006-2010</h2>
                  </div>

                  <p>
                    It is a long established fact that a reader will bedistracted by the readable content of a page when looking at its layout. 
                    The point of using Lorem Ipsum is that it has a more-or-less normal distribution.
                  </p>
                </div>

                <div className="aboutus-history-single">
                  <div className="aboutus-history-text">
                    <h2>HISTORY</h2>
                  </div>

                  <div className="aboutus-date-box">
                    <h2>2011-2015</h2>
                  </div>

                  <p>
                    It is a long established fact that a reader will bedistracted by the readable content of a page when looking at its layout. 
                    The point of using Lorem Ipsum is that it has a more-or-less normal distribution.
                  </p>
                </div>

                <div className="aboutus-history-single">
                  <div className="aboutus-history-text">
                    <h2>HISTORY</h2>
                  </div>

                  <div className="aboutus-date-box">
                    <h2>2016-2020</h2>
                  </div>

                  <p>
                   It is a long established fact that a reader will bedistracted by the readable content of a page when looking at its layout. 
                   The point of using Lorem Ipsum is that it has a more-or-less normal distribution.
                  </p>
                </div>
              </div>
            </div>

            <div
              className={`aboutus-tab ${
                activeTab === "growth" ? "active-tab" : ""
              }`}
            >
              <div className="aboutus-tab-content-inner">
                <div className="aboutus-tab-content-inner-text">
                  <h2>Our Growth</h2>

                  <p>
                   There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. 
                   All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks.
                  </p>
                </div>

                <div className="aboutus-growth-graph">
                  <img src={growthGraph} alt="growth graph" />
                </div>
              </div>
            </div>

            <div
              className={`aboutus-tab ${
                activeTab === "mission" ? "active-tab" : ""
              }`}
            >
              <div className="aboutus-tab-content-inner">
                <div className="aboutus-tab-content-inner-text">
                  <h2>Our Mission</h2>

                  <p>
                   There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. 
                   If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything.
                  </p>
                    <button className="thm-btn" data-text="Get Started +">
                        Get Started +
                    </button>
                </div>
                <div className="aboutus-tab-content-inner-img">
                  <img src={missionImg} alt="mission" />
                </div>
              </div>
            </div>

            <div
              className={`aboutus-tab ${
                activeTab === "vision" ? "active-tab" : ""
              }`}
            >
              <div className="aboutus-tab-content-inner">
                <div className="aboutus-tab-content-inner-text">
                  <h2>Our Vision</h2>

                  <p>
                  There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. 
                  If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything.
                  </p>

                  <div className="aboutus-btn-box">
                    <button className="thm-btn" data-text="Get Started +">
                        Get Started +
                    </button>
                  </div>
                </div>

                <div className="aboutus-tab-content-inner-img">
                  <img src={visionImg} alt="vision" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsFeature;



