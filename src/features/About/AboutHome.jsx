import React from "react";
import ServicesHero from "../common/ServicesHero";
import heroBg from "../../assets/images/ServicesPage/service-hero.jpg";
import AboutUsFeature from "./AboutUsFeature";
import WorkPerformance from "../Home/WorkPerformance";
import AboutProjects from "./AboutProjects";
import BrandSection from "../Home/BrandSection";
function AboutHome() {

  return (
    <div>
      <ServicesHero
        title="About Us"
        currentPage="About Us"
        heroBg={heroBg}
      />
      <WorkPerformance />
      <AboutUsFeature />
      <AboutProjects />
      <BrandSection />

    </div>
  );
}

export default AboutHome;