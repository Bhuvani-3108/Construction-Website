
import React from "react";
import ServicesHero from "../../common/ServicesHero";
import heroBg from "../../../assets/images/ServicesPage/service-hero.jpg";
import ServicesDetails from "./ServicesDetails";
import BrandSection from "../../Home/BrandSection";

function GeneralHome() {

  return (
    <div>

      <ServicesHero
        title="General Contracting"
        currentPage="General Contracting"
        heroBg={heroBg}
      />
      <ServicesDetails />

      <BrandSection />

    </div>
  );
}

export default GeneralHome;