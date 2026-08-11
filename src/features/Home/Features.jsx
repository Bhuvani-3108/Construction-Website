
import "../../styles/HomePage/Features.css";

import featureImg1 from "../../assets/images/features/feature-img-1.jpg";
import featureImg2 from "../../assets/images/features/feature-img-2.jpg";
import featureImg3 from "../../assets/images/features/feature-img-3.jpg";


import {
  HiOutlineHomeModern,
  HiOutlineBuildingOffice2,
} from "react-icons/hi2";

import { PiBlueprintLight } from "react-icons/pi";

const Features = () => {
  return (
    <section className="feature-four">
      <div className="container">
        <div className="section-title">
          <div className="section-title-top">
            <span className="line"></span>
            <h5>OUR FEATURES</h5>
            <span className="line"></span>
          </div>

          <h2>Our Best Features</h2>
        </div>

        <div className="feature-grid">
          <div className="feature-four__single">
            <div className="feature-four__single-img">
              <img src={featureImg1} alt="feature" />
            </div>
          </div>

          <div className="feature-four__single style2">
            <div className="feature-four__single-icon">
              <HiOutlineHomeModern />
            </div>

            <div className="feature-four__single-content">
              <span>EXPLORE THE FEATURES</span>

              <h2>
                <a href="/">House Planning</a>
              </h2>

              <p>
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium, totam rem aperiam,
              </p>
            </div>
          </div>

          <div className="feature-four__single">
            <div className="feature-four__single-img">
              <img src={featureImg2} alt="feature" />
            </div>
          </div>

          <div className="feature-four__single style2">
            <div className="feature-four__single-icon">
              <HiOutlineBuildingOffice2 />
            </div>

            <div className="feature-four__single-content">
              <span>EXPLORE THE FEATURES</span>

              <h2>
                <a href="/">Coal Excavation</a>
              </h2>

              <p>
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium, totam rem aperiam,
              </p>
            </div>
          </div>

          <div className="feature-four__single">
            <div className="feature-four__single-img">
              <img src={featureImg3} alt="feature" />
            </div>
          </div>

          <div className="feature-four__single style2">
            <div className="feature-four__single-icon">
              <PiBlueprintLight />
            </div>

            <div className="feature-four__single-content">
              <span>EXPLORE THE FEATURES</span>

              <h2>
                <a href="/">Interior Design</a>
              </h2>

              <p>
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium, totam rem aperiam,
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;