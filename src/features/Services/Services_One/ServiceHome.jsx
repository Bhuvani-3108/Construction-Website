

import React from "react";
import ServicesHero from "../../common/ServicesHero";
import heroBg from "../../../assets/images/ServicesPage/service-hero.jpg";
import WhyChooseTwo from "./WhyChooseTwo";
import FeatureTwo from "./FeatureTwo";
import AboutProjects from "../../About/AboutProjects";
import ServicesOne from "./ServicesOne";
import BrandSection from "../../Home/BrandSection";

function ServiceHome() {

  return (
    <div>

      <ServicesHero
        title="Services Us"
        currentPage="Services"
        heroBg={heroBg}
      />

      <WhyChooseTwo />

      <FeatureTwo />

      <AboutProjects />

      <ServicesOne />

      <BrandSection />

    </div>
  );
}

export default ServiceHome;