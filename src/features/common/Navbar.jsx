import React, { useState } from "react";
import "../../styles/Common_css/Navbar.css";
import logo from "../../assets/images/logo.png";
import { NavLink } from "react-router-dom";

import {
  FaFacebookF,
  FaTwitter,
  FaGooglePlusG,
  FaLinkedinIn,
  FaSearch,
  FaBars,
  FaShoppingBag,
  FaChevronDown,
  FaTimes,
  FaAngleRight,
  FaPinterestP,
  FaInstagram,
} from "react-icons/fa";

import {
  FiMapPin,
  FiMail,
  FiPhoneCall,
} from "react-icons/fi";

const Navbar = () => {

  const [cityOpen, setCityOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState("");

  return (
    <>

      <div className="topbar">
        <div className="topbar-left">

          <div
            className="city-dropdown"
            onClick={() => setCityOpen(!cityOpen)}
          >
            <span>New York</span>

            <FaChevronDown className="down-icon" />

            {cityOpen && (
              <div className="city-menu">
                <div className="city-item active">
                  New York
                </div>

                <div className="city-item">
                  Sydney
                </div>

                <div className="city-item">
                  Khulna
                </div>

                <div className="city-item">
                  Dhaka
                </div>

                <div className="city-item">
                  Los Angeles
                </div>
              </div>
            )}
          </div>

          <div className="top-links">
            <a href="/">People</a>
            <a href="/">Careers</a>
            <a href="/">News</a>
          </div>
        </div>

        <div className="social-section">

          <span>Get Social With Us!</span>

          <div className="social-icons">

            <div className="social-circle">
              <FaFacebookF />
            </div>

            <div className="social-circle">
              <FaTwitter />
            </div>

            <div className="social-circle">
              <FaGooglePlusG />
            </div>

            <div className="social-circle">
              <FaLinkedinIn />
            </div>

          </div>
        </div>
      </div>


      <div className="middle-header">

        <div className="logo">
          <img src={logo} alt="logo" />
        </div>

        <div className="contact-boxes">

          <div className="contact-item">

            <div className="contact-icon">
              <FiMapPin />
            </div>

            <div>
              <h4>Our Location</h4>
              <p>25/7 Barden, London</p>
            </div>

          </div>

          <div className="contact-item">

            <div className="contact-icon">
              <FiMail />
            </div>

            <div>
              <h4>Online Support</h4>
              <p>info@Const24.com</p>
            </div>

          </div>

          <div className="contact-item">

            <div className="contact-icon">
              <FiPhoneCall />
            </div>

            <div>
              <h4>Free Contact</h4>
              <p>02-425-562-2457</p>
            </div>

          </div>

        </div>
      </div>


      <div className="navbar-wrapper">

        <div className="navbar">

          <ul className="nav-links">

            <li className="dropdown">

              <NavLink to="/">Home +</NavLink>

              <div className="dropdown-menu white-menu">
                <a href="/">Home</a>
              </div>

            </li>

            <li className="dropdown">

              <NavLink to="/about">About +</NavLink>

              <div className="dropdown-menu light-menu">
                <NavLink to="/about">About One</NavLink>
                <NavLink to="/">About Two</NavLink>
              </div>

            </li>

            <li className="dropdown">

              <NavLink to="/services">Services +</NavLink>

              <div className="dropdown-menu services-menu">
                <NavLink to="/services">Services</NavLink>
                <NavLink to="/general-contracting">General Contracting</NavLink>
                <NavLink to="/material-management">Material Management</NavLink>
              </div>

            </li>

            <li className="dropdown">

              <NavLink to="/team">Pages +</NavLink>

              <div className="dropdown-menu white-menu">
                <NavLink to="/team">Team</NavLink>
                <NavLink to="/team-details">Team Details</NavLink>
              </div>

            </li>

            <li className="dropdown">

              <NavLink to="/blog">Blog +</NavLink>

              <div className="dropdown-menu white-menu">
                <NavLink to="/blog">
                  Blog
                </NavLink>
              </div>

            </li>

            <li>
              <NavLink to="/contact">Contact</NavLink>
            </li>
          </ul>
          <div className="right-actions">

            <div
              className="action-box"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <FaSearch />
            </div>

            <div className="action-box cart-box">
              <FaShoppingBag />
              <span className="cart-count">0</span>
            </div>

            <div
              className="action-box"
              onClick={() => setMobileMenu(true)}
            >
              <FaBars />
            </div>

          </div>

        </div>
      </div>


      {searchOpen && (

        <div className="search-overlay">

          <div className="search-box">

            <input
              type="text"
              placeholder="Search Here..."
            />

            <button>
              <FaSearch />
            </button>

          </div>


        </div>

      )}

      <div
        className={`mobile-menu ${
          mobileMenu ? "show-mobile-menu" : ""
        }`}
      >

        <div className="mobile-menu-top">

          <img
            src={logo}
            alt="logo"
            className="mobile-logo"
          />

          <FaTimes
            className="close-mobile"
            onClick={() => setMobileMenu(false)}
          />

        </div>

        <div className="mobile-links">


  <div>
    <div
      className="mobile-link"
      onClick={() =>
        setOpenMobileDropdown(
          openMobileDropdown === "home" ? "" : "home"
        )
      }
    >
      <span>Home</span>
      <FaAngleRight />
    </div>

    {openMobileDropdown === "home" && (
      <div className="mobile-dropdown">
        <p>Home Style 1</p>
        <p>Home Style 2</p>
        <p>Home Style 3</p>
      </div>
    )}
  </div>

  <div>
    <div
      className="mobile-link"
      onClick={() =>
        setOpenMobileDropdown(
          openMobileDropdown === "about" ? "" : "about"
        )
      }
    >
      <span>About</span>
      <FaAngleRight />
    </div>

    {openMobileDropdown === "about" && (
      <div className="mobile-dropdown">
        <p>About Company</p>
        <p>Team</p>
        <p>Pricing</p>
      </div>
    )}
  </div>


  <div>
    <div
      className="mobile-link"
      onClick={() =>
        setOpenMobileDropdown(
          openMobileDropdown === "services"
            ? ""
            : "services"
        )
      }
    >
      <span>Services</span>
      <FaAngleRight />
    </div>

    {openMobileDropdown === "services" && (
      <div className="mobile-dropdown">
        <p>General Contracting</p>
        <p>Building Renovation</p>
        <p>Architecture Design</p>
      </div>
    )}
  </div>


  <div>
    <div
      className="mobile-link"
      onClick={() =>
        setOpenMobileDropdown(
          openMobileDropdown === "page" ? "" : "page"
        )
      }
    >
      <span>Page</span>
      <FaAngleRight />
    </div>

    {openMobileDropdown === "page" && (
      <div className="mobile-dropdown">
        <p>Projects</p>
        <p>Testimonials</p>
        <p>FAQ</p>
      </div>
    )}
  </div>


  <div>
    <div
      className="mobile-link"
      onClick={() =>
        setOpenMobileDropdown(
          openMobileDropdown === "blog" ? "" : "blog"
        )
      }
    >
      <span>Blog</span>
      <FaAngleRight />
    </div>

    {openMobileDropdown === "blog" && (
      <div className="mobile-dropdown">
        <p>Blog Grid</p>
        <p>Blog Details</p>
      </div>
    )}
  </div>

  <div
  className={`mobile-link ${
    openMobileDropdown === "about"
      ? "active-mobile-link"
      : ""
  }`}
>
    <span>Contact</span>
  </div>

</div>


        <div className="mobile-contact">

          <div className="mobile-contact-item">

            <div className="mobile-contact-icon">
              <FiMail />
            </div>

            <span>needhelp@const.com</span>

          </div>

          <div className="mobile-contact-item">

            <div className="mobile-contact-icon">
              <FiPhoneCall />
            </div>

            <span>666 888 0000</span>

          </div>

        </div>


        <div className="mobile-socials">
          <FaTwitter />
          <FaFacebookF />
          <FaPinterestP />
          <FaInstagram />
        </div>

      </div>

    </>
  );
};

export default Navbar;