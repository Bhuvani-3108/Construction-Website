import React, { useState } from "react";
import "../../../styles/ServicesPages/General_Contracting_styles/ServicesDetails.css";

import {
  FaArrowRight,
  FaCheck,
  FaSearch,
  FaPhoneAlt,
  FaDownload,
} from "react-icons/fa";

import serviceImg1 from "../../../assets/images/ServicesPage/service-details-1.jpg";
import serviceImg2 from "../../../assets/images/ServicesPage/service-details-2.jpg";

import qualityImg from "../../../assets/images/ServicesPage/service-details-3.jpg";
import interiorImg from "../../../assets/images/ServicesPage/service-details-4.jpg";
import personalImg from "../../../assets/images/ServicesPage/service-details-5.jpg";

const ServicesDetails = () => {
  const [activeTab, setActiveTab] = useState("quality");

  return (
    <section className="services-details-page">
      <div className="services-details-container">
        <div className="services-details-row">

          <div className="services-details-left">

            <div className="services-details__content">

              <div className="services-details__img1">
                <img src={serviceImg1} alt="" />
              </div>

              <div className="services-details__text-box1">

                <div className="title">
                  <h2>General Contracting</h2>
                </div>

                <div className="text-1">
                  <p>
                    Labore et dolore magna aliqua. Ut enim ad minim veniam,
                    quis nexercitatiullamco laboris nisi ut aliquip ex ea
                    commodo consequat. Duis aute dolreprehenderit in voluptate
                    velit esse cillum dolore eu fugiat nulla pariatur.
                    Excepteur sint.
                  </p>

                  <p>
                    Ut enim ad minim veniam, quis nostrud exercitation ullamco
                    laboris nisi ut aliquip ex ea commodo consequat. Duis aute
                    irure dolor in reprehenderit in voluptate.
                  </p>
                </div>

              </div>

              <div className="services-details__text-box2">

                <div className="services-details__text-box2-grid">

                  <div className="services-details__text-box2-img">
                    <img src={serviceImg2} alt="" />
                  </div>

                  <div className="services-details__text-box2-content">

                    <div className="title">
                      <h2>Planning Work</h2>
                    </div>

                    <div className="services-box2-top-text">
                      <p>
                        Duis aute irure dolor in reprehenderit in voluptate
                        velit esse cillum dolore eu fugiat.
                      </p>
                    </div>

                    <ul>

                      <li>
                        <div className="icon">
                          <FaCheck />
                        </div>

                        <div className="text">
                          <p>Ut enim ad minim veniam</p>
                        </div>
                      </li>

                      <li>
                        <div className="icon">
                          <FaCheck />
                        </div>

                        <div className="text">
                          <p>Voluptate velit esse cillum dolore</p>
                        </div>
                      </li>

                      <li>
                        <div className="icon">
                          <FaCheck />
                        </div>

                        <div className="text">
                          <p>Quis nostrud exercitation ullamco</p>
                        </div>
                      </li>

                    </ul>

                  </div>

                </div>

              </div>

              <div className="services-details__text-box3">

                <p>
                  Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut
                  odit aut fugit quia consequuntur magni dolores eos qui ratione
                  volsnesciunt. Neque porro quisquam est, qui dolorem ipsum quia
                  dolor sit amet, consectetur, sed quia non numquam eius modi
                  tempora incidunt ut labore et dolore.
                </p>

                <ul>

                  <li>

                    <div className="icon">
                      <FaCheck />
                    </div>

                    <div className="box3-text">
                      <p>
                        Nostrud exercitation ullamco laboris consequat.
                        Reprehenderit in voluptate
                      </p>
                    </div>

                  </li>

                  <li>

                    <div className="icon">
                      <FaCheck />
                    </div>

                    <div className="box3-text">
                      <p>
                        Velit esse cillum dolore eu fugiat nulla pariatur.
                        Excepteur sint occaecat
                      </p>
                    </div>

                  </li>

                </ul>

              </div>

              <div className="services-details__tab-box">

                <div className="services-details__tab-button">

                  <ul className="tab-buttons">

                    <li
                      className={activeTab === "quality" ? "active-btn" : ""}
                      onClick={() => setActiveTab("quality")}
                    >
                      <h4>Quality Materials</h4>
                    </li>

                    <li
                      className={activeTab === "interior" ? "active-btn" : ""}
                      onClick={() => setActiveTab("interior")}
                    >
                      <h4>Interior Design</h4>
                    </li>

                    <li
                      className={activeTab === "personal" ? "active-btn" : ""}
                      onClick={() => setActiveTab("personal")}
                    >
                      <h4>Personal Care</h4>
                    </li>

                    <li
                      className={activeTab === "support" ? "active-btn" : ""}
                      onClick={() => setActiveTab("support")}
                    >
                      <h4>Super Support</h4>
                    </li>

                  </ul>

                </div>

                <div className="services-details__tab-content-item">

                  {activeTab === "quality" && (
                    <div className="tab-content-box">

                      <div className="tab-content-img">
                        <img src={qualityImg} alt="" />
                      </div>

                      <div className="tab-content-text">

                        <p>
                          Consequuntur magni dolores eos qui ratione
                          volsnesciunt. Neq quisquam est, qui dolorem ipsum
                          quia dolor sit amet, Nemo enim ipsvoluptatequia
                          voluptas sit
                        </p>

                        <p>
                          aliquam quaerat voluptatem. consequuntur magni dolores
                          eos qui ratione volsnesciunt. Neque porro quisquam
                          est, qui quia dolor sit
                        </p>

                      </div>

                    </div>
                  )}

                  {activeTab === "interior" && (
                    <div className="tab-content-box">

                      <div className="tab-content-img">
                        <img src={interiorImg} alt="" />
                      </div>

                      <div className="tab-content-text">

                        <p>
                          It is a long established fact that a reader will be
                          distracted by the readable content of a page when
                          looking at its layout. The point of using Lorem Ipsum
                        </p>

                        <p>
                          There are many variations of passages of Lorem Ipsum
                          available, but the majority have suffered alteration
                          in some form,
                        </p>

                      </div>

                    </div>
                  )}

                  {activeTab === "personal" && (
                    <div className="tab-content-box">

                      <div className="tab-content-img">
                        <img src={personalImg} alt="" />
                      </div>

                      <div className="tab-content-text">

                        <p>
                          Contrary to popular belief, Lorem Ipsum is not simply
                          random text. It has roots in a piece of classical
                          Latin literature from 45 BC, making it over 2000 years
                          old
                        </p>

                        <p>
                          The standard chunk of Lorem Ipsum used since the 1500s
                          is reproduced below for those interested. Sections
                          1.10.32 and 1.10.33 from
                        </p>

                      </div>

                    </div>
                  )}

                  {activeTab === "support" && (
                    <div className="tab-content-box support-tab-box">

                      <form className="support-form">

                        <div className="support-form-top">

                          <div className="support-input-box">
                            <input
                              type="text"
                              placeholder="Full Name"
                            />
                          </div>

                          <div className="support-input-box">
                            <input
                              type="email"
                              placeholder="Email Address"
                            />
                          </div>

                        </div>

                        <div className="support-textarea-box">
                          <textarea
                            placeholder="Your Message"
                          ></textarea>
                        </div>

                        <div className="support-btn-box">
                          <button type="submit" className="thm-btn" data-text="Send Message +">
                            Send Message +
                          </button>
                        </div>

                      </form>

                    </div>
                  )}

                </div>

              </div>

            </div>

          </div>

          <div className="services-details-right">

            <div className="services-details__sidebar">

              <div className="services-details__sidebar-single">

                <div className="title">
                  <h2>Search</h2>
                </div>

                <form className="services-details-search-form">

                  <input
                    type="search"
                    placeholder="Search..."
                  />

                  <button type="submit">
                    <FaSearch />
                  </button>

                </form>

              </div>

              <div className="services-details__sidebar-single">

                <div className="title">
                  <h2>Services Category</h2>
                </div>

                <div className="services-details-category">

                  <ul className="services-details-category-list">

                    <li>
                      <a href="/" className="active">
                        General Contracting
                        <span>
                          <FaArrowRight />
                        </span>
                      </a>
                    </li>

                    <li>
                      <a href="/">
                        Material Management
                        <span>
                          <FaArrowRight />
                        </span>
                      </a>
                    </li>

                    <li>
                      <a href="/">
                        Building Renovation
                        <span>
                          <FaArrowRight />
                        </span>
                      </a>
                    </li>

                    <li>
                      <a href="/">
                        Architecture Design
                        <span>
                          <FaArrowRight />
                        </span>
                      </a>
                    </li>

                    <li>
                      <a href="/">
                        Multistory Build
                        <span>
                          <FaArrowRight />
                        </span>
                      </a>
                    </li>

                  </ul>

                </div>

              </div>

              <div className="services-details__sidebar-single">

                <div className="services-details-button-box">

                  <div className="btn-one">
                    <a href="/">
                      Download Doc
                      <span>
                        <FaDownload />
                      </span>
                    </a>
                  </div>

                  <div className="btn-one btn-one--two">
                    <a href="/">
                      Download Pdf
                      <span>
                        <FaDownload />
                      </span>
                    </a>
                  </div>

                </div>

              </div>

              <div className="services-details__sidebar-single services-details-contact-box">

                <div className="title">
                  <h2>Need Any Help</h2>
                </div>

                <p>
                 Ut enim ad minim veniam, nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
                 Duis aute irure dolor reprehenderit in voluptate velit esse

                </p>

                <div className="number">

                  <a href="tel:66655599900">

                    <span>
                      <FaPhoneAlt />
                    </span>

                    666-555-999-00

                  </a>

                </div>

              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default ServicesDetails;