import React from "react";
import "../../styles/Blog/BlogCards.css";

import { FaUserAlt, FaComments } from "react-icons/fa";

import blog1 from "../../assets/images/blog/blog-1.jpg";
import blog2 from "../../assets/images/blog/blog-2.jpg";
import blog3 from "../../assets/images/blog/blog-3.jpg";
import blog4 from "../../assets/images/blog/blog-4.jpg";
import blog5 from "../../assets/images/blog/blog-5.jpg";
import blog6 from "../../assets/images/blog/blog-6.jpg";

const blogItems = [
  {
    id: 1,
    image: blog1,
    title: "The Coal Mine Production And Transportation",
  },

  {
    id: 2,
    image: blog2,
    title: "Improve Workflow With Agile Construction",
  },

  {
    id: 3,
    image: blog3,
    title: "Recent Commercial Real Estate Transactions",
  },

  {
    id: 4,
    image: blog4,
    title: "What Are The Benefits Of Leed Certification",
  },

  {
    id: 5,
    image: blog5,
    title: "Professional Approach Always Quality Work",
  },

  {
    id: 6,
    image: blog6,
    title: "Satisfaction For The Customer Our First Priority",
  },
];

function BlogCards() {
  return (
    <section className="blogcards-section">
      <div className="blogcards-container">
        <div className="blogcards-grid">
          {blogItems.map((item) => (
            <div className="blogcards-item" key={item.id}>
              <div className="blogcards-image-wrap">
                <div className="blogcards-image-inner">
                  <img src={item.image} alt={item.title} />
                </div>
              </div>

              <div className="blogcards-content">
                <div className="blogcards-meta">
                  <div className="blogcards-meta-item">
                    <FaUserAlt />
                    <span>Jhon Smith</span>
                  </div>

                  <div className="blogcards-meta-item">
                    <FaComments />
                    <span>2 Comment</span>
                  </div>
                </div>
                <h3>{item.title}</h3>
                <button className="thm-btn" data-text="Read More +">
                    Read More +
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BlogCards;