
import React, { useEffect, useState } from "react";
import "../../../styles/ServicesPages/Services_one/WhyChooseTwo.css";

import chooseImg from "../../../assets/images/ServicesPage/why-choose-two-img.jpg";
import shape1 from "../../../assets/images/ServicesPage/why-choose-shape1.png";

const progressData = [
  {
    id: 1,
    title: "Project Planning",
    percent: " - 85%",
    width: "85%",
  },
  {
    id: 2,
    title: "Project Planning",
    percent: " - 75%",
    width: "75%",
  },
  {
    id: 3,
    title: "Project Planning",
    percent: " - 65%",
    width: "65%",
  },
];

const WhyChooseTwo = () => {

  const [startAnimation, setStartAnimation] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setStartAnimation(true);
    }, 200);
  }, []);

  return (
    <section className="why-choose-two-main">

      <section className="why-choose-two-sec">

        <div className="shape1">
          <img src={shape1} alt="shape" />
        </div>

        <div className="why-choose-two-container">

          <div className="why-choose-two-wrapper">

            <div className="why-choose-two__content">

              <div className="why-choose-two-sec-title">

                <div className="why-choose-two-sec-title__tagline">
                  <h6>WHY CHOOSE US</h6>
                  <span className="right"></span>
                </div>

                <h2 className="why-choose-two-sec-title__title">
                  Superior And Popular
                  <br />
                  Services Provide
                </h2>

                <p className="why-choose-two-sec-title__text">
                  Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut
                  odit aut fugit, sed quia consequuntur magni dolores eos qui
                  ratione voluptatem sequi nesciunt.
                </p>

              </div>

              <div className="why-choose-two__content-progress">

                {progressData.map((item, index) => (
                  <div
                    key={item.id}
                    className={`why-choose-two__content-progress-single ${
                      index === progressData.length - 1 ? "mar0" : ""
                    }`}
                  >

                    <div className="top">

                      <h3>{item.title}</h3>

                      <div className="count-text">
                        {item.percent}
                      </div>

                    </div>

                    <div className="bar">

                      <div
                        className="bar-inner"
                        style={{
                          width: startAnimation ? item.width : "0%"
                        }}
                      ></div>

                    </div>

                  </div>
                ))}

              </div>

            </div>

          </div>

        </div>

        <div
          className="why-choose-two__img"
          style={{
            backgroundImage: `url(${chooseImg})`,
          }}
        ></div>

      </section>

    </section>
  );
};

export default WhyChooseTwo;