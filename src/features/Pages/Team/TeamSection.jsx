import React from "react";
import "../../../styles/Pages/Team/TeamSection.css";

import team1 from "../../../assets/images/Team/team-1.jpg";
import team2 from "../../../assets/images/Team/team-2.jpg";
import team3 from "../../../assets/images/Team/team-3.jpg";
import team4 from "../../../assets/images/Team/team-4.jpg";
import team5 from "../../../assets/images/Team/team-5.jpg";
import team6 from "../../../assets/images/Team/team-6.jpg";
import team7 from "../../../assets/images/Team/team-7.jpg";
import team8 from "../../../assets/images/Team/team-8.jpg";

const teamData = [
  {
    id: 1,
    image: team1,
    name: "Martyn D Joseph",
    role: "Senior Worker",
  },
  {
    id: 2,
    image: team2,
    name: "Martyn D Joseph",
    role: "Senior Worker",
  },
  {
    id: 3,
    image: team3,
    name: "Martyn D Joseph",
    role: "Senior Worker",
  },
  {
    id: 4,
    image: team4,
    name: "Martyn D Joseph",
    role: "Senior Worker",
  },
  {
    id: 5,
    image: team5,
    name: "Martyn D Joseph",
    role: "Senior Worker",
  },
  {
    id: 6,
    image: team6,
    name: "Martyn D Joseph",
    role: "Senior Worker",
  },
  {
    id: 7,
    image: team7,
    name: "Martyn D Joseph",
    role: "Senior Worker",
  },
  {
    id: 8,
    image: team8,
    name: "Martyn D Joseph",
    role: "Senior Worker",
  },
];

const TeamSection = () => {
  return (
    <section className="team-section">
      <div className="team-container">
        <div className="team-grid">
          {teamData.map((item) => (
            <div className="team-card" key={item.id}>
              <div className="team-image-box">
                <img
                  src={item.image}
                  alt={item.name}
                  className="team-image"
                />

                <div className="team-overlay"></div>

                <div className="team-content">
                  <h3>{item.name}</h3>
                  <span>{item.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;