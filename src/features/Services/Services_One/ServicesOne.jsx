import React from "react";
import "../../../styles/ServicesPages/Services_one/ServicesOne.css";

import serviceImg1 from "../../../assets/images/servicesPage/service-1.jpg";
import serviceImg2 from "../../../assets/images/ServicesPage/service-2.jpg";
import serviceImg3 from "../../../assets/images/ServicesPage/service-3.jpg";

const servicesData = [
  {
    id: 1,
    image: serviceImg1,
    title: "House Extensions",
    text: "Ut enim ad minim veniam, quis nostrude ex exercitation ullamco laboris nisi ut aliquip ea commodo consequat.",
  },
  {
    id: 2,
    image: serviceImg2,
    title: "Exterior Design",
    text: "Ut enim ad minim veniam, quis nostrude ex exercitation ullamco laboris nisi ut aliquip ea commodo consequat.",
  },
  {
    id: 3,
    image: serviceImg3,
    title: "Electrical Services",
    text: "Ut enim ad minim veniam, quis nostrude ex exercitation ullamco laboris nisi ut aliquip ea commodo consequat.",
  },
];

const ServicesOne = () => {
  return (
    <section className="services-one-sec">
      <div className="services-one-container">
        <div className="services-one-top">
          <span className="services-one-subtitle">OUR SERVICES</span>

          <h2 className="services-one-title">
            Our Professional Services
          </h2>
        </div>

        <div className="services-one-row">
          {servicesData.map((item) => (
            <div className="services-one-col" key={item.id}>
              <div className="services-one__single">
                <div className="services-one__single-img">
                  <img src={item.image} alt={item.title} />
                </div>

                <div className="services-one__single-content">
                  <div className="services-one__single-content-title">
                    <h2>
                      <a href="/">{item.title}</a>
                    </h2>
                  </div>

                  <div className="services-one__single-content-bottom">
                    <p>{item.text}</p>

                    <div className="services-one__single-btn">
                    <button className="thm-btn" data-text="Read More +">
                        Read More +
                    </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesOne;