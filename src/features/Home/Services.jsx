

import "../../styles/HomePage/Service.css";

import {
  FaArrowRight,
  FaHouse,
} from "react-icons/fa6";

import {
  FaBuilding,
} from "react-icons/fa";

import {
  GiBrickWall,
} from "react-icons/gi";

import {
  MdOutlinePhoto,
} from "react-icons/md";

const servicesData = [

  {
    id: 1,
    title: "Coal Excavation",
    desc:
      "Lorem ipsum is simply free text dolor amet consec adipisc.",
    icon: <GiBrickWall />,
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1400&auto=format&fit=crop",
    active: true,
  },

  {
    id: 2,
    title: "House Planning",
    desc:
      "Lorem ipsum is simply free text dolor amet consec adipisc.",
    icon: <FaHouse />,
    image:
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1400&auto=format&fit=crop",
  },

  {
    id: 3,
    title: "Mine Factory",
    desc:
      "Lorem ipsum is simply free text dolor amet consec adipisc.",
    icon: <FaBuilding />,
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1400&auto=format&fit=crop",
  },

  {
    id: 4,
    title: "Icon Painting",
    desc:
      "Lorem ipsum is simply free text dolor amet consec adipisc.",
    icon: <MdOutlinePhoto />,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1400&auto=format&fit=crop",
  },

];

function Services() {

  return (

    <section className="services-three">

      <div className="shape1"></div>
      <div className="shape2"></div>

      <div className="services-container">

        <div className="services-three-top">

          <div className="services-left">

            <div className="services-subtitle">

              <span className="left-line"></span>

              <h6>Company Services</h6>

              <span className="right-line"></span>

            </div>

            <h2 className="services-title">
              Our Company Best <br />
              Services
            </h2>

          </div>

          <div className="services-right">

            <p>
              There are many variations of passages of Lorem Ipsum
              available, but the majority have suffered alteration
              in some form.
            </p>

          </div>

        </div>

        <div className="services-grid">

          {servicesData.map((item) => (

            <div
              className={`service-box ${item.active ? "active" : ""}`}
              key={item.id}
            >

              <div
                className="service-box-bg"
                style={{
                  backgroundImage: `url(${item.image})`,
                }}
              ></div>

              <div className="service-icon">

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


              <div className="service-btn">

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

export default Services;