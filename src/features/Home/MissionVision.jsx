import React from "react";
import "../../styles/HomePage/MissionVision.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";

import { FaDraftingCompass } from "react-icons/fa";
import { MdOutlineVisibility } from "react-icons/md";

import bg1 from "../../assets/images/mission/bg-1.jpg";
import bg2 from "../../assets/images/mission/bg-2.jpg";
import bg3 from "../../assets/images/mission/bg-3.jpg";

const bgImages = [bg1, bg2, bg3];

const MissionVision = () => {
  return (
    <section className="mission-vision-one">
      <Swiper
        modules={[Navigation, Autoplay]}
        loop={true}
        speed={1800}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        className="slider-bg-slide"
      >
        {bgImages.map((img, index) => (
          <SwiperSlide key={index}>
            <div
              className="bg-slide"
              style={{
                backgroundImage: `url(${img})`,
              }}
            ></div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="slider-bg-slide-overly"></div>

      <div className="container">
        <div className="mission-vision-one__inner">
          <div className="row">
            <div className="col-xl-6 col-lg-6">
              <div className="mission-vision-one__single">
                <div className="icon-box">
                  <div className="flip-icon">
                    <span className="front-icon">
                      <FaDraftingCompass />
                    </span>
                    <span className="back-icon">
                      <MdOutlineVisibility />
                    </span>
                  </div>
                </div>

                <h2>Our Mission</h2>

                <p>
                  Incididunt ut labore et dolore magna aliqua enim veniam,
                  quis nos trud exer dolor ullamco laboris nisi aliquip.
                </p>
              </div>
            </div>

            <div className="col-xl-6 col-lg-6">
              <div className="mission-vision-one__single">
                <div className="icon-box">
                  <div className="flip-icon">
                    <span className="front-icon">
                      <MdOutlineVisibility />
                    </span>

                    <span className="back-icon">
                      <FaDraftingCompass />
                    </span>
                  </div>
                </div>

                <h2>Our Vision</h2>

                <p>
                  Incididunt ut labore et dolore magna aliqua enim veniam,
                  quis nos trud exer dolor ullamco laboris nisi aliquip.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;