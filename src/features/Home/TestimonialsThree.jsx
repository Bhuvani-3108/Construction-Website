import React from "react";
import "../../styles/HomePage/TestimonialsThree.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import {
  FaArrowLeft,
  FaArrowRight,
  FaQuoteRight,
  FaStar,
  FaRegStar,
} from "react-icons/fa";

import person1 from "../../assets/images/testimonials/testi-1.jpg";
import person2 from "../../assets/images/testimonials/testi-2.jpg";

import bg1 from "../../assets/images/testimonials/bg-1.jpg";
import bg2 from "../../assets/images/testimonials/bg-2.jpg";
import bg3 from "../../assets/images/testimonials/bg-3.jpg";
import bg4 from "../../assets/images/testimonials/bg-4.jpg";
import bg5 from "../../assets/images/testimonials/bg-5.jpg";
import bg6 from "../../assets/images/testimonials/bg-6.jpg";
import bg7 from "../../assets/images/testimonials/bg-7.jpg";
import bg8 from "../../assets/images/testimonials/bg-8.jpg";
import bg9 from "../../assets/images/testimonials/bg-9.jpg";

const testimonials = [
  {
    id: 1,
    name: "Jhon Smith",
    role: "CEO At Laboratory",
    image: person1,
    text: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words",
  },
  {
    id: 2,
    name: "David Cooper",
    role: "CEO At Laboratory",
    image: person2,
    text: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words",
  },
  {
    id: 3,
    name: "Jhon Smith",
    role: "CEO At Laboratory",
    image: person1,
    text: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words",
  },
  {
    id: 4,
    name: "David Cooper",
    role: "CEO At Laboratory",
    image: person2,
    text: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words",
  },
];

const TestimonialsThree = () => {
  return (
    <section className="testimonials-three">
      <div className="testimonials-three__img1">
        <img src={bg1} alt="" />
      </div>

      <div className="testimonials-three__img2">
        <img src={bg2} alt="" />
      </div>

      <div className="testimonials-three__img3">
        <img src={bg3} alt="" />
      </div>

      <div className="testimonials-three__img4">
        <img src={bg4} alt="" />
      </div>

      <div className="testimonials-three__img5">
        <img src={bg5} alt="" />
      </div>

      <div className="testimonials-three__img6">
        <img src={bg6} alt="" />
      </div>

      <div className="testimonials-three__img7">
        <img src={bg7} alt="" />
      </div>

      <div className="testimonials-three__img8">
        <img src={bg8} alt="" />
      </div>

      <div className="testimonials-three__img9">
        <img src={bg9} alt="" />
      </div>

      <div className="container">
        <div className="testimonials-three__top">
          <div className="sec-title">
            <div className="sec-title__tagline">
              <span>OUR TESTIMONIALS</span>
              <div className="line"></div>
            </div>

            <h2>Our Sweet Client Say</h2>
          </div>

          <div className="testimonial-nav">
            <div className="testimonial-prev">
              <FaArrowLeft />
            </div>

            <div className="testimonial-next">
              <FaArrowRight />
            </div>
          </div>
        </div>

        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={30}
          slidesPerView={2}
          speed={1200}
          loop={true}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          navigation={{
            nextEl: ".testimonial-next",
            prevEl: ".testimonial-prev",
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },

            992: {
              slidesPerView: 2,
            },
          }}
          className="testimonials-slider"
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="testimonials-three__single">
                <div className="img-box">
                  <img src={item.image} alt={item.name} />
                </div>

                <div className="testimonials-three__single-inner">
                  <div className="title-box">
                    <h3>{item.name}</h3>
                    <span>{item.role}</span>
                  </div>

                  <div className="text-box">
                    <p>{item.text}</p>
                  </div>

                  <ul className="rating-box">
                    <li>
                      <FaStar />
                    </li>

                    <li>
                      <FaStar />
                    </li>

                    <li>
                      <FaStar />
                    </li>

                    <li>
                      <FaStar />
                    </li>

                    <li>
                      <FaRegStar />
                    </li>
                  </ul>

                  <div className="quote-icon">
                    <FaQuoteRight />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TestimonialsThree;