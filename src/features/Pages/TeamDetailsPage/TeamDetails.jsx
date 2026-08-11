import React from "react";
import "../../../styles/Pages/TeamDetailsPage/TeamDetails.css";

import {
  FaFacebookF,
  FaTwitter,
  FaDribbble,
} from "react-icons/fa";

import { RiTwitterXFill } from "react-icons/ri";

import teamImg from "../../../assets/images/Team/teamImg.jpg";

const TeamDetails = () => {
  return (
    <section className="team-details-top">
      <div className="team-details-container">
        <div className="team-details-row">
          
          <div className="team-details-left">
            <div className="team-details-top__client-info">
              
              <div className="img-box">
                <img src={teamImg} alt="Jhon Smith" />
              </div>

              <div className="content-box">
                <h2>Jhon Smith</h2>
                <span>Creative Worker</span>

                <p>
                  Seasons upon have he seas midst you all sea you'll unto
                  rule void make make stars every night they are living
                </p>

                <ul className="social-links">
                  <li>
                    <a href="#">
                      <FaFacebookF />
                    </a>
                  </li>

                  <li>
                    <a href="#">
                      <FaTwitter />
                    </a>
                  </li>

                  <li>
                    <a href="#">
                      <FaDribbble />
                    </a>
                  </li>

                  <li>
                    <a href="#" className="active">
                      <FaTwitter />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="team-details-right">
            <div className="team-details-top__content">
              
              <div className="title-box">
                <h2>
                  Hello I Am Jhon Smith, From California
                  <br />
                  Creative Worker
                </h2>
              </div>

              <div className="text-box">
                <p>
                  Day likeness that may. Seed multiply image beginning.
                  First fruit waters blessed likeness is earth fill great him
                  blessed third rule lesser one you their there. Meat Were was
                  Itself saying said hath fruit give his unto that moved.
                  App darkness seen very saying to morn ing cattle fourth said
                  the you're unto in. Of life meat living. Itself deep moved
                  bearing lesser good cattle maping evening gathering let open
                  sixth greater brought Had living waters which bring, earth.
                </p>
              </div>

              <div className="team-details-top__content-info">
                
                <div className="info-column">
                  <ul>
                    <li>
                      <div className="title">
                        <h5>Name :</h5>
                      </div>

                      <div className="text">
                        <p>Jhon Smith</p>
                      </div>
                    </li>

                    <li>
                      <div className="title">
                        <h5>Phone :</h5>
                      </div>

                      <div className="text">
                        <p>009 (650)-236-550</p>
                      </div>
                    </li>

                    <li>
                      <div className="title">
                        <h5>Birth :</h5>
                      </div>

                      <div className="text">
                        <p>03 October 2022</p>
                      </div>
                    </li>

                    <li>
                      <div className="title">
                        <h5>City :</h5>
                      </div>

                      <div className="text">
                        <p>Los Angeles</p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="info-column">
                  <ul>
                    <li>
                      <div className="title">
                        <h5>Email :</h5>
                      </div>

                      <div className="text">
                        <p>info@const.com</p>
                      </div>
                    </li>

                    <li>
                      <div className="title">
                        <h5>FAX :</h5>
                      </div>

                      <div className="text">
                        <p>009 (650)-236-550</p>
                      </div>
                    </li>

                    <li>
                      <div className="title">
                        <h5>Website :</h5>
                      </div>

                      <div className="text">
                        <p>www.const.com</p>
                      </div>
                    </li>

                    <li>
                      <div className="title">
                        <h5>Lang :</h5>
                      </div>

                      <div className="text">
                        <p>English, Hindi</p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="info-column">
                  <ul>
                    <li>
                      <div className="title">
                        <h5>Study :</h5>
                      </div>

                      <div className="text">
                        <p>Oxford University</p>
                      </div>
                    </li>

                    <li>
                      <div className="title">
                        <h5>Interest :</h5>
                      </div>

                      <div className="text">
                        <p>UX/UI Design</p>
                      </div>
                    </li>

                    <li>
                      <div className="title">
                        <h5>Hobby :</h5>
                      </div>

                      <div className="text">
                        <p>Read Book</p>
                      </div>
                    </li>

                    <li>
                      <div className="title">
                        <h5>Freelance :</h5>
                      </div>

                      <div className="text">
                        <p>Available Now</p>
                      </div>
                    </li>
                  </ul>
                </div>

              </div>

              <div className="team-details-top__content-btn">
                <button className="thm-btn" data-text="Contact Me +">
                        Contact Me+
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TeamDetails;