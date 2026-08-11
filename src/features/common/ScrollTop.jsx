import React, { useEffect, useState } from "react";
import { FaAngleUp } from "react-icons/fa";
import "../../styles/Common_css/ScrollTop.css";

const ScrollTop = () => {

  const [showButton, setShowButton] = useState(false);

  useEffect(() => {

    const handleScroll = () => {

      if (window.scrollY > 1200) {
        setShowButton(true);
      } else {
        setShowButton(false);
      }

    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  const scrollToTop = () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  };

  return (
    <>
      {showButton && (
        <div
          className="scroll-top-btn"
          onClick={scrollToTop}
        >
          <FaAngleUp />
        </div>
      )}
    </>
  );
};

export default ScrollTop;