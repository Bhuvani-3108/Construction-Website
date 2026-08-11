import React, { useState, useEffect } from "react";
import "../../styles/Common_css/ComNavbar.css";
import "../../styles/Common_css/Button.css";

import { NavLink } from "react-router-dom";

import logo from "../../assets/images/logo.png";

import {
  FaMapMarkerAlt,
  FaEnvelopeOpenText,
  FaPhoneAlt,
  FaBars,
  FaTimes,
  FaSearch,
  FaShoppingBag,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaGooglePlusG,
  FaPlus,
} from "react-icons/fa";

const ComNavbar = () => {
  const [dropdown, setDropdown] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [sideMenu, setSideMenu] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    if (searchOpen || sideMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [searchOpen, sideMenu]);

  return (
    <>
      <header className="com-top-header">

        <div className="com-logo-box">

          <img
            src={logo}
            alt="logo"
            className="com-logo-image"
          />

        </div>

        <div className="com-header-contact-wrapper">

          <div className="com-header-contact">

            <FaMapMarkerAlt className="com-header-icon" />

            <div className="com-contact-text">
              <h4>Our Location</h4>
              <p>25/7 Barden, London</p>
            </div>

          </div>

          <div className="com-header-contact">

            <FaEnvelopeOpenText className="com-header-icon" />

            <div className="com-contact-text">
              <h4>Online Support</h4>
              <p>info@Const24.com</p>
            </div>

          </div>

          <div className="com-header-contact">

            <FaPhoneAlt className="com-header-icon" />

            <div className="com-contact-text">
              <h4>Free Contact</h4>
              <p>02-425-562-2457</p>
            </div>

          </div>

        </div>

        <div
          className="com-header-menu-icon"
          onClick={() => setSideMenu(true)}
        >
          <FaBars />
        </div>

      </header>

      <nav className="com-navbar">

        <ul className={`com-nav-links ${mobileMenu ? "com-active-menu" : ""}`}>

          <li
            onMouseEnter={() => setDropdown("home")}
            onMouseLeave={() => setDropdown(null)}
          >

            <NavLink to="/">
              Home <FaPlus className="com-plus-icon" />
            </NavLink>

            {dropdown === "home" && (
              <div className="com-dropdown">

                <NavLink to="/">Home</NavLink>
                <NavLink to="/">Home Two</NavLink>
              </div>
            )}
          </li>
          <li
            onMouseEnter={() => setDropdown("about")}
            onMouseLeave={() => setDropdown(null)}
          >

            <NavLink to="/">
              About <FaPlus className="com-plus-icon" />
            </NavLink>

            {dropdown === "about" && (
              <div className="com-dropdown">

                <NavLink to="/about">
                  About One
                </NavLink>

                <NavLink to="/">
                  About Two
                </NavLink>

              </div>
            )}

          </li>

          <li
            onMouseEnter={() => setDropdown("services")}
            onMouseLeave={() => setDropdown(null)}
          >

            <NavLink to="/">
              Services <FaPlus className="com-plus-icon" />
            </NavLink>

            {dropdown === "services" && (
              <div className="com-dropdown com-service-dropdown">
                <NavLink to="/services">
                  Services
                </NavLink>

                <NavLink to="/general-contracting">
                  General Contracting
                </NavLink>

                <NavLink to="/material-management">
                  Material Management
                </NavLink>

              </div>
            )}

          </li>

          <li
            onMouseEnter={() => setDropdown("pages")}
            onMouseLeave={() => setDropdown(null)}
          >

            <NavLink to="/">
              Pages <FaPlus className="com-plus-icon" />
            </NavLink>

            {dropdown === "pages" && (
              <div className="com-dropdown">

                <NavLink to="/team">
                  Team
                </NavLink>

                <NavLink to="/team-details">
                 Team Details
                </NavLink>

              </div>
            )}

          </li>

          <li
            onMouseEnter={() => setDropdown("blog")}
            onMouseLeave={() => setDropdown(null)}
          >

            <NavLink to="/">
              Blog <FaPlus className="com-plus-icon" />
            </NavLink>

            {dropdown === "blog" && (
              <div className="com-dropdown">
                <NavLink to="/blog">
                  Blog
                </NavLink>
              </div>
            )}

          </li>

          <li>
            <NavLink to="/contact">
              Contact
            </NavLink>
          </li>

        </ul>

        <div className="com-nav-right">

          <div
            className="com-search-icon"
            onClick={() => setSearchOpen(true)}
          >
            <FaSearch />
          </div>

          <div className="com-cart-box">

            <FaShoppingBag />

            <span>0</span>

          </div>

          <button
            className="thm-btn"
            data-text="Get Started +"
          >
            Get Started +
          </button>

          <div
            className="com-mobile-menu-btn"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            <FaBars />
          </div>

        </div>

      </nav>

      <div
        className={`com-search-overlay ${
          searchOpen ? "com-show-search" : ""
        }`}
      >

        <div
          className="com-close-search"
          onClick={() => setSearchOpen(false)}
        >
          <FaTimes />
        </div>

        <div className="com-search-box">

          <input
            type="text"
            placeholder="Search Here..."
          />

          <button>
            <FaSearch />
          </button>

        </div>

      </div>

      <div
        className={`com-side-menu ${
          sideMenu ? "com-show-side-menu" : ""
        }`}
      >

        <div className="com-side-menu-content">

          <div
            className="com-close-side-menu"
            onClick={() => setSideMenu(false)}
          >
            <FaTimes />
          </div>

          <div className="com-side-scroll">

            <h3>ABOUT US</h3>

            <div className="com-line"></div>

            <p>
              Contrary to popular belief, Lorem Ipsum is not simply random text.
              It has roots in a piece of classical Latin literature from 45 BC.
            </p>

            <h3>GET A FREE QUOTE</h3>

            <div className="com-line"></div>

            <form>

              <input
                type="text"
                placeholder="Name"
              />

              <input
                type="email"
                placeholder="Email"
              />

              <textarea placeholder="Message..."></textarea>

          <button
            className="thm-btn"
            data-text="Submit Now"
          >
            Submit Now
          </button>

            </form>

            <h3>CONTACT INFO</h3>

            <div className="com-line"></div>

            <div className="com-contact-info">

              <p>📍 88 Brooklyn Street, New York</p>

              <p>📞 +1 555-9990-153</p>

              <p>✉ info@example.com</p>

            </div>

            <div className="com-social-icons">

              <a href="/">
                <FaFacebookF />
              </a>

              <a href="/">
                <FaTwitter />
              </a>

              <a href="/">
                <FaLinkedinIn />
              </a>

              <a href="/">
                <FaGooglePlusG />
              </a>

            </div>

          </div>

        </div>

      </div>
    </>
  );
};

export default ComNavbar;

