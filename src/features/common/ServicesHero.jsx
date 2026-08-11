import React from "react";
import "../../styles/Common_css/ServicesHero.css";


const ServicesHero = ({ title, currentPage, heroBg }) => {
  return (
    <section
      className="services-hero"
      style={{
        backgroundImage: `url(${heroBg})`,
      }}
    >
      <div className="services-hero__overlay"></div>

      <div className="services-hero__content">

        <h1 className="services-hero__title">
          {title}
        </h1>

        <div className="services-hero__breadcrumb">

          <span className="services-hero__breadcrumb-link">
            Home
          </span>

          <span className="services-hero__breadcrumb-separator">
            -
          </span>

          <span className="services-hero__breadcrumb-current">
            {currentPage}
          </span>

        </div>

      </div>
    </section>
  );
};

export default ServicesHero;