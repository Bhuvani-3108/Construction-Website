import React from "react";
import "../../styles/HomePage/pricingPlan.css";
import { FaPlus } from "react-icons/fa";
import "../../styles/Common_css/Button.css";


const pricingPlans = [
  {
    id: 1,
    title: "Start Plan",
    price: "$79.99",
    features: [
      "100% Insurance",
      "Custom Business Rules",
      "Professional Design",
      "Design and Build",
      "10 Year maintenance",
    ],
  },

  {
    id: 2,
    title: "Standard Plan",
    price: "$89.99",
    features: [
      "100% Insurance",
      "Custom Business Rules",
      "Professional Design",
      "Design and Build",
      "10 Year maintenance",
    ],
  },

  {
    id: 3,
    title: "Premium Plan",
    price: "$99.99",
    features: [
      "100% Insurance",
      "Custom Business Rules",
      "Professional Design",
      "Design and Build",
      "10 Year maintenance",
    ],
  },
];

const PricingPlan = () => {
  return (
    <section className="pricing">
      <div className="container">
        <div className="pricing-top">
          <div className="pricing-tag">
            <div className="line"></div>

            <span>PRICING & PLANS</span>

            <div className="line"></div>
          </div>

          <h2>Pricing Plan</h2>
        </div>

        <div className="pricing-wrapper">
          {pricingPlans.map((item) => (
            <div className="pricing-card" key={item.id}>
              <div className="plan-label">
                <span>{item.title}</span>
              </div>

              <div className="price-box">
                <h3>{item.price}</h3>

                <p>Per Month</p>
              </div>

              <div className="divider"></div>

              <ul className="feature-list">
                {item.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>

            
              
            <button className="thm-btn" data-text="Buy Now +">
              Buy Now +
            </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingPlan;