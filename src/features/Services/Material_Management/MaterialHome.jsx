
import React from "react";
import ServicesHero from "../../common/ServicesHero";
import heroBg from "../../../assets/images/ServicesPage/service-hero.jpg";
import ServicesDetails from "../General_Contracting/ServicesDetails";
import BrandSection from "../../Home/BrandSection";

function MaterialHome() {
  return (
    <div>
      <ServicesHero
        title="Material Management"
        currentPage="Material Management"
        heroBg={heroBg}
      />

      <ServicesDetails activeService="material-management" />

      <BrandSection />
    </div>
  );
}

export default MaterialHome;