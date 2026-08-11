import React from "react";
import "../../../styles/ServicesPages/Services_one/ServiceHero.css";
import heroBg from "../../../assets/images/ServicesPage/service-hero.jpg";

const ServiceHero = () => {
  return (
    <section
      className="service-hero"
      style={{
        backgroundImage: `url(${heroBg})`,
      }}
    >
      <div className="service-hero-overlay"></div>

      <div className="service-hero-content">

        <h1>Services Us</h1>

        <div className="service-breadcrumb">
          <span>Home</span>

          <span className="service-dot">-</span>

          <span>Services Us</span>
        </div>

      </div>
    </section>
  );
};

export default ServiceHero;