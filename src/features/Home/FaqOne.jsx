
import React, { useState } from "react";
import "../../styles/HomePage/FaqOne.css";

import { FiPlus, FiMinus } from "react-icons/fi";
import faqImg from "../../assets/images/faq/faq-img.jpg";

const faqData = [
  {
    id: 1,
    question: "What is included in your service?",
    answer:
      "There are many variations of passages the majority have suffered alteration in some fo injected humour, or randomised words believable.",
  },
  {
    id: 2,
    question: "Can i get payment terms?",
    answer:
      "There are many variations of passages the majority have suffered alteration in some fo injected humour, or randomised words believable.",
  },
  {
    id: 3,
    question: "We create sustainable growth.",
    answer:
      "There are many variations of passages the majority have suffered alteration in some fo injected humour, or randomised words believable.",
  },
];

const FaqOne = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-one">
      <div className="container">
        <div className="row">
          <div className="col-xl-6 col-lg-6">
            <div className="faq-one__img">
              <img src={faqImg} alt="faq" />
            </div>
          </div>

          <div className="col-xl-6 col-lg-6">
            <div className="faq-one__accordion">
              <div className="sec-title">
                <div className="sec-title__tagline">
                  <span>Frequently Asked Questions</span>
                  <div className="line"></div>
                </div>

                <h2>Have Any Questions</h2>
              </div>

              <ul className="accordion-box">
                {faqData.map((item, index) => (
                  <li
                    className={`block ${
                      activeIndex === index ? "active-block" : ""
                    }`}
                    key={item.id}
                  >
                    <div
                      className={`acc-btn ${
                        activeIndex === index ? "active" : ""
                      }`}
                      onClick={() => toggleAccordion(index)}
                    >
                      <h3>
                        {item.id}. {item.question}
                      </h3>

                      <div className="icon-outer">
                        {activeIndex === index ? (
                          <FiMinus />
                        ) : (
                          <FiPlus />
                        )}
                      </div>
                    </div>

                    <div
                      className={`acc-content ${
                        activeIndex === index ? "current" : ""
                      }`}
                    >
                      <div className="inner">
                        <p>{item.answer}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqOne;