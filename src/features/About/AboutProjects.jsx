import React, { useState } from "react";
import "../../styles/AboutPage/AboutProjects.css";

import {
  FaGavel,
  FaIndustry,
  FaBuilding,
  FaChartBar,
  FaCity,
} from "react-icons/fa";

import project1 from "../../assets/images/AboutPages/AboutProjects/project-1.jpg";
import project2 from "../../assets/images/AboutPages/AboutProjects/project-2.jpg";
import project3 from "../../assets/images/AboutPages/AboutProjects/project-3.jpg";
import project4 from "../../assets/images/AboutPages/AboutProjects/project-4.jpg";

const projects = [
  {
    id: 1,
    category: "factory",
    image: project1,
    title: "Texture Interture",
    subtitle: "Factory",
  },
  {
    id: 2,
    category: "office",
    image: project2,
    title: "Modern Building",
    subtitle: "Office",
  },
  {
    id: 3,
    category: "interior",
    image: project3,
    title: "Creative Workspace",
    subtitle: "Interior",
  },
  {
    id: 4,
    category: "building",
    image: project4,
    title: "Urban Architecture",
    subtitle: "Building",
  },
];

const filters = [
  {
    id: "all",
    label: "All Project",
    icon: <FaGavel />,
  },
  {
    id: "factory",
    label: "Factory",
    icon: <FaIndustry />,
  },
  {
    id: "office",
    label: "Offices",
    icon: <FaBuilding />,
  },
  {
    id: "interior",
    label: "Interios",
    icon: <FaChartBar />,
  },
  {
    id: "building",
    label: "Building",
    icon: <FaCity />,
  },
];

const AboutProjects = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((item) => item.category === activeFilter);

  return (
    <section className="aboutproject-one-sec">
      <div className="aboutproject-container-fluid">
        <div className="aboutproject-sec-title">
          <span>OUR PROJECT</span>

          <h2>Our Working Project</h2>
        </div>

        <div className="aboutproject-one__menu-box">
          <ul className="aboutproject-filter">
            {filters.map((filter) => (
              <li
                key={filter.id}
                className={activeFilter === filter.id ? "active" : " "}
                onClick={() => setActiveFilter(filter.id)}
              >
                <div className="aboutproject-filter-text">
                  <span className="aboutproject-filter-icon">
                    {filter.icon}
                  </span>

                  {filter.label}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="aboutproject-grid">
          {filteredProjects.map((project) => (
            <div className="aboutproject-single" key={project.id}>
              <div className="aboutproject-single-img">
                <div className="aboutproject-inner">
                  <img src={project.image} alt={project.title} />
                  <div className="aboutproject-overlay"></div>
                  <div className="aboutproject-link">
                    <a href="/">
                      <span>+</span>
                    </a>
                  </div>

                  <div className="aboutproject-content-box">
                    <h2>{project.title}</h2>
                    <p>{project.subtitle}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutProjects;