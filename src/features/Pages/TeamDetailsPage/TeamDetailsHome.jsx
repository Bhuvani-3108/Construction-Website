import React from 'react'
import ServicesHero from "../../common/ServicesHero";
import heroBg from "../../../assets/images/ServicesPage/service-hero.jpg";
import TeamDetails from './TeamDetails';
import BrandSection from '../../Home/BrandSection';
import TeamSectionThree from './TeamSectionThree';

function TeamDetailsHome() {
  return (
    <div>
        <ServicesHero
         title="Team Details"
         currentPage="Team Details"
         heroBg={heroBg}
        />
        <TeamDetails />
        <TeamSectionThree />
        <BrandSection />

    </div>
  )
}

export default TeamDetailsHome
