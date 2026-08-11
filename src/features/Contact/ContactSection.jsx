import React from "react";
import "../../styles/ContactPage/ContactSection.css";

import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdOutlineMail } from "react-icons/md";

const ContactSection = () => {
  return (
    <section className="contact-page">
      <div className="container">
        <div className="contact-page-wrapper">
          
          <div className="contact-page-left">
            <div className="contact-page-title">
              <h2>Get In Touch</h2>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <FaLocationDot />
              </div>

              <div className="contact-info-content">
                <h3>Address</h3>

                <p>
                  46 suvastu arcade, 3rd Floor <br />
                  palace road, London.
                </p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <FaPhoneAlt />
              </div>

              <div className="contact-info-content">
                <h3>Phone</h3>

                <a href="tel:882562562584">88 256 256 2584</a>

                <a href="tel:882562562584">88 256 256 2584</a>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <MdOutlineMail />
              </div>

              <div className="contact-info-content">
                <h3>Email</h3>

                <a href="mailto:info@madina.com">
                  info@madina.com
                </a>

                <a href="mailto:info@madina.com">
                  info@madina.com
                </a>
              </div>
            </div>
          </div>

          <div className="contact-page-right">
            <form>
              <div className="form-grid">
                <div className="form-group">
                  <input type="text" placeholder="Full Name" />
                </div>

                <div className="form-group">
                  <input type="email" placeholder="Email Address" />
                </div>

                <div className="form-group">
                  <input type="text" placeholder="Phone" />
                </div>

                <div className="form-group">
                  <input type="text" placeholder="Subject" />
                </div>
              </div>

              <div className="form-group textarea-group">
                <textarea placeholder="Your Message"></textarea>
              </div>
                <button  type="submit" className="thm-btn" data-text="Send Message +">
                    Send Message +
                </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;