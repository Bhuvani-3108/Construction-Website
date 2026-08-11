import "../../styles/HomePage/Projects.css";
import "../../styles/Common_css/Button.css";


import project1 from "../../assets/images/Projects/project1.jpg";
import project2 from "../../assets/images/Projects/project2.jpg";
import project3 from "../../assets/images/Projects/project3.jpg";
import project4 from "../../assets/images/Projects/project4.jpg";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const projects = [
  {
    id: 1,
    title: "Dowson Construction",
    category: "Construction",
    img: project1,
  },
  {
    id: 2,
    title: "Dowson Construction",
    category: "Construction",
    img: project2,
  },
  {
    id: 3,
    title: "Dowson Construction",
    category: "Construction",
    img: project3,
  },
  {
    id: 4,
    title: "Dowson Construction",
    category: "Construction",
    img: project4,
  },
];

export default function Projects() {
  return (
    <section className="projects">

      <div className="projects-header">
        <span className="subtitle">LATEST PROJECT</span>

        <h2>
          Our Latest Completed And <br />
          Running Projects.
        </h2>
      </div>

      <Swiper
        modules={[Autoplay]}
        spaceBetween={25}
        slidesPerView={3}
        loop={true}
        speed={1200}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        breakpoints={{
          0: {
            slidesPerView: 1,
          },

          576: {
            slidesPerView: 1,
          },

          768: {
            slidesPerView: 2,
          },

          992: {
            slidesPerView: 3,
          },
        }}
        className="projects-swiper"
      >
        {projects.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="project-card">

              <img src={item.img} alt={item.title} />

              <div className="overlay">

                <div className="plus">+</div>

                <div className="text">
                  <p>{item.category}</p>

                  <h3>{item.title}</h3>
                </div>

              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

  <div className="projects-btn">
    
  <button className="thm-btn" data-text="View All Portfolio +">
    View All Portfolio +
  </button>

</div>
    </section>
  );
}