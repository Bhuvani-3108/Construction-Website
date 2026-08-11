import React from "react";
import "../../styles/HomePage/BrandSection.css";

import brandBg from "../../assets/images/brand/brand-bg.png";
import logo1 from "../../assets/images/brand/brand-1.png";
import logo2 from "../../assets/images/brand/brand-2.png";
import logo3 from "../../assets/images/brand/brand-3.png";
import logo4 from "../../assets/images/brand/brand-4.png";

const BrandSection = () => {
  return (
    <section
      className="brand-section"
      style={{
        backgroundImage: `url(${brandBg})`,
      }}
    >
      <div className="brand-overlay"></div>

      <div className="container">
        <div className="brand-wrapper">
          <div className="brand-item">
            <img src={logo1} alt="brand" />
          </div>

          <div className="brand-item">
            <img src={logo2} alt="brand" />
          </div>

          <div className="brand-item">
            <img src={logo3} alt="brand" />
          </div>

          <div className="brand-item">
            <img src={logo4} alt="brand" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandSection;