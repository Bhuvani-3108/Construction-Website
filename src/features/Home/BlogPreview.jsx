import React from "react";
import "../../styles/HomePage/BlogPreview.css";

import { FaUserAlt, FaComments, FaArrowRight } from "react-icons/fa";

import blog1 from "../../assets/images/blog/blog-1.jpg";
import blog2 from "../../assets/images/blog/blog-2.jpg";
import blog3 from "../../assets/images/blog/blog-3.jpg";

const blogData = [
  {
    id: 1,
    image: blog1,
    title: "What Are The Benefits Of Leed Certification",
  },

  {
    id: 2,
    image: blog2,
    title: "Professional Approch Always Quality Work",
  },

  {
    id: 3,
    image: blog3,
    title: "Satisfection For The Customer Our First Parity",
  },
];

const BlogPreview = () => {
  return (
    <section className="blog-preview">
      <div className="container">
        <div className="blog-section-title">
          <div className="blog-subtitle">
            <span></span>
            <h5>OUR BLOG</h5>
            <span></span>
            </div>
            <h2>Our Latest News</h2>
          </div>
        <div className="blog-wrapper">
          {blogData.map((item) => (
            <div className="blog-card" key={item.id}>
              <div className="blog-image">

                <div className="blog-image-inner">
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="blog-date">
                  <span>12</span>
                  <p>May</p>
                </div>

              </div>
              <div className="blog-content">
                <div className="blog-meta">
                  <div className="meta-item">
                    <FaUserAlt />

                    <span>Dani Smith</span>
                  </div>

                  <div className="meta-item">
                    <FaComments />

                    <span>2 Comment</span>
                  </div>
                </div>
                <h3>{item.title}</h3>
                <p>
                  Consectetur adipisicing elit, sed do eiusmod tempor incididunt
                  ut labore
                </p>

                <a href="/">
                  READ MORE <FaArrowRight />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;