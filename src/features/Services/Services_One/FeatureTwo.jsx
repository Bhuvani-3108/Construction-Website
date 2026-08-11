import React from "react";

import "../../../styles/ServicesPages/Services_one/FeatureTwo.css";

import { FaArrowRight, FaHouse } from "react-icons/fa6";
import { FaBuilding } from "react-icons/fa";
import { GiBrickWall } from "react-icons/gi";
import { MdOutlinePhoto } from "react-icons/md";

import bgPattern from "../../../assets/images/ServicesPage/feature-two-bg.png";

const whyChooseData = [
  {
    id: 1,
    title: "Coal Excavation",
    desc:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam,",
    icon: <GiBrickWall />,
  },

  {
    id: 2,
    title: "House Planning",
    desc:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam,",
    icon: <FaHouse />,
    active: true,
  },

  {
    id: 3,
    title: "Mine Factory",
    desc:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam,",
    icon: <FaBuilding />,
  },

  {
    id: 4,
    title: "Interior Design",
    desc:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam,",
    icon: <MdOutlinePhoto />,
  },
];

function WhyChooseCards() {

  return (

    <section className="whychoose-section">

      <div
        className="whychoose-bg-pattern"
        style={{
          backgroundImage: `url(${bgPattern})`,
        }}
      ></div>

      <div className="whychoose-container">

        <div className="whychoose-heading-wrap">

          <div className="whychoose-subtitle">

            <span className="whychoose-line"></span>

            <h6>OUR FEATURE</h6>

            <span className="whychoose-line"></span>

          </div>

          <h2>
            Why Choose Us
          </h2>

        </div>

        <div className="whychoose-grid">

          {whyChooseData.map((item) => (

            <div
              className={`whychoose-card ${
                item.active ? "active-card" : ""
              }`}
              key={item.id}
            >

              <div className="whychoose-circle-top"></div>

              <div className="whychoose-circle-bottom"></div>

              <div className="whychoose-icon">

                {item.icon}

              </div>

              <h3>

                <a href="/">
                  {item.title}
                </a>

              </h3>

              <p>
                {item.desc}
              </p>

              <div className="whychoose-arrow">

                <a href="/">

                  <FaArrowRight />

                </a>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>

  );
}

export default WhyChooseCards;