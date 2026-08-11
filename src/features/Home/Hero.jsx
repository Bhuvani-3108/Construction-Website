


import React, { useEffect, useState } from "react";
import "../../styles/HomePage/Hero.css";
import "../../styles/Common_css/Button.css";


import {
  FaArrowLeft,
  FaArrowRight,
} from "react-icons/fa";


import hero1 from "../../assets/images/hero1.jpg";
import hero2 from "../../assets/images/hero2.jpg";
import hero3 from "../../assets/images/hero3.jpg";


const slides = [
  {
    image: hero2,
    small: "OUR TOP CONSTRUCTION.",
    title: "Best solution for construction",
    desc: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },

  {
    image: hero3,
    small: "OUR TOP CONSTRUCTION.",
    title: "A Modern Construction & Industrial",
    desc: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },

  {
    image: hero1,
    small: "CONSTRUCTION BUSINESS.",
    title: "We build something new and consistent.",
    desc: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const slider = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(slider);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  return (
    <div className="hero">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`hero-slide ${
            index === current ? "active" : ""
          }`}
          style={{
            backgroundImage: `url(${slide.image})`,
          }}
        >
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <h3 className="hero-small">
              {slide.small}
            </h3>

            <h2 className="hero-title">
              {slide.title}
            </h2>

            <p className="hero-desc">
              {slide.desc}
            </p>

            <button className="thm-btn" data-text="Read More +">
              Read More +
            </button>
          </div>
        </div>
      ))}

      <button
        className="hero-arrow hero-left"
        onClick={prevSlide}
      >
        <FaArrowLeft />
      </button>

      <button
        className="hero-arrow hero-right"
        onClick={nextSlide}
      >
        <FaArrowRight />
      </button>
    </div>
  );
};

export default Hero;