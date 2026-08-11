import React from "react";
import "../../../styles/Pages/TeamDetailsPage/TeamSectionThree.css";

import team1 from "../../../assets/images/Team/team-1.jpg";
import team2 from "../../../assets/images/Team/team-2.jpg";
import team3 from "../../../assets/images/Team/team-3.jpg";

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
];

const TeamSectionThree = () => {
  return (
    <section className="team-three-section">


      <div className="team-three-title">
        <span>OUR TEAM</span>
        <h2>Our Expert Member</h2>
      </div>

      <div className="team-three-container">
        <div className="team-three-grid">

          {teamData.map((item) => (
            <div className="team-three-card" key={item.id}>

              <div className="team-three-image-box">

                <img
                  src={item.image}
                  alt={item.name}
                  className="team-three-image"
                />

                <div className="team-three-content">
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

export default TeamSectionThree;