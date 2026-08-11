
import "../../styles/Common_css/Footer.css";
import vehicle from "../../assets/images/Footer/vehicle.png"; 
import post1 from "../../assets/images/Footer/post1.jpg";
import post2 from "../../assets/images/Footer/post2.jpg";
import logo from "../../assets/images/logo.png";
import { FaFacebookF, FaTwitter, FaPinterestP, FaLinkedinIn } from "react-icons/fa";


export default function Footer() {
  return (
    <footer className="footer-one-sec">
      <div className="footer-one__top">
        <div className="container footer-grid">

          <div className="footer-widget__about-logo">
            <img src={logo} alt="logo" />

            <p className="footer-widget__about-text">
             Duis aute irure dolor in reprehenderit on voluptate velit esse cillum dolore eu nulla pariatur.
            Excepteur sint occaecat
            </p>

            <div className="social">

              <a href="/">
                <span className="first">
                  <FaFacebookF />
                </span>
                <span className="second">
                  <FaFacebookF />
                </span>
              </a>
              <a href="/">
                <span className="first">
                  <FaTwitter />
                </span>
                <span className="second">
                  <FaTwitter />
                </span>
              </a>

              <a href="/">
                <span className="first">
                  <FaPinterestP />
                </span>
                <span className="second">
                  <FaPinterestP />
                </span>
              </a>

              <a href="/">
                <span className="first">
                  <FaLinkedinIn />
                </span>
                <span className="second">
                  <FaLinkedinIn />
                </span>
              </a>

            </div>
          </div>

          <div>
            <h3 className="footer-widget__title">Our Services</h3>
            <ul className="links">
              <li><a href="#">About Company</a></li>
              <li><a href="#">Company Services</a></li>
              <li><a href="#">Company News</a></li>
              <li><a href="#">Company Project</a></li>
              <li><a href="#">Our Case Study</a></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-widget__title">Our Explore</h3>
            <ul className="links">
              <li><a href="#">Project Planing</a></li>
              <li><a href="#">Cost Calculator</a></li>
              <li><a href="#">Our Testimonials</a></li>
              <li><a href="#">Mining Sector</a></li>
              <li><a href="#">Closure & Reform</a></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-widget__title">Featured Posts</h3>

            <div className="post">
              <img src={post1} alt="" />
              <div>
                <p>Although Many People May Overlook The Need</p>
                <span>12 june 2022</span>
              </div>
            </div>

            <div className="post">
              <img src={post2} alt="" />
              <div>
                <p>Veterans In Business Network National Conference</p>
                <span>12 june 2022</span>
              </div>
            </div>
          </div>

        </div>

        <div className="vehicle-track">
          <img src={vehicle} alt="vehicle" />
        </div>
      </div>

      <div className="footer-bottom">
        <p>Copyright ©2022. All rights reserved to <span>Const</span></p>

        <div className="bottom-links">
          <a href="#">Terms & Condition</a>
          <a href="#">Services</a>
          <a href="#">Careers</a>
        </div>
      </div>
    </footer>
  );
}