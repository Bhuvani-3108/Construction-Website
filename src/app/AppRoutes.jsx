
import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "../features/common/Navbar";
import ComNavbar from "../features/common/ComNavbar";
import Footer from "../features/common/Footer";
import Home from "../features/Home/Home";
import AboutHome from "../features/About/AboutHome";
import ServiceHome from "../features/Services/Services_One/ServiceHome";
import GeneralHome from "../features/Services/General_Contracting/GeneralHome";
import MaterialHome from "../features/Services/Material_Management/MaterialHome";
import TeamHome from "../features/Pages/Team/TeamHome";
import TeamDetailsHome from "../features/Pages/TeamDetailsPage/TeamDetailsHome";
import BlogHome from "../features/Blog/BlogHome";
import ContactHome from "../features/Contact/ContactHome";
import ScrollTop from "../features/common/ScrollTop";


function AppRoutes() {
  return (
    <>
     <ScrollTop />
    <Routes>
      <Route path="/" element={<><Navbar /><Home /><Footer /></>} />
      <Route path="/about" element={<><ComNavbar /><AboutHome /><Footer /></>} />
      <Route path="/services" element={<><ComNavbar /><ServiceHome /><Footer /></>} />
      <Route path="/general-contracting" element={<><ComNavbar /><GeneralHome/><Footer /></>} />
      <Route path="/material-management" element={<><ComNavbar /><MaterialHome/><Footer /></>} />
      <Route path="/team" element={<><ComNavbar /><TeamHome/><Footer /></>} />
      <Route path="/team-details" element={<><ComNavbar /><TeamDetailsHome/><Footer /></>} />
      <Route path="/blog" element={<><ComNavbar /><BlogHome/><Footer /></>} />
      <Route path="/contact" element={<><ComNavbar /><ContactHome/><Footer /></>} />
    </Routes>
    </>
  );
}

export default AppRoutes;


