import React from 'react'
import ServicesHero from "../common/ServicesHero";
import heroBg from "../../assets/images/ServicesPage/service-hero.jpg";
import ContactMap from '../common/ContactMap';
import ContactSection from './ContactSection';
import BrandSection from '../Home/BrandSection';
function ContactHome() {
  return (
    <div>
        <ServicesHero
        title="Contact US"
        currentPage="Contact Us"
        heroBg={heroBg}
      />
      <ContactMap />
      <ContactSection />
      <BrandSection />
    </div>
  )
}
export default ContactHome
