import React from 'react'
import ServicesHero from "../../common/ServicesHero";
import heroBg from "../../../assets/images/ServicesPage/service-hero.jpg";
import TeamSection from './TeamSection';
import BrandSection from '../../Home/BrandSection';

function TeamHome() {
  return (
    <div>
      <ServicesHero
        title="Team Member"
        currentPage="Team Member"
        heroBg={heroBg}
      />
      <TeamSection />
      <BrandSection />
    </div>
    
  )
}

export default TeamHome
