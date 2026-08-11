import React from 'react'
import ServicesHero from "../common/ServicesHero";
import heroBg from "../../assets/images/ServicesPage/service-hero.jpg";
import BlogCards from './BlogCards';
import BrandSection from '../Home/BrandSection';
function BlogHome() {
  return (
    <div>
      <ServicesHero
        title="Latest News"
        currentPage="Blog Grid"
        heroBg={heroBg}
      />
      <BlogCards />
      <BrandSection />
    </div>
  )
}

export default BlogHome
