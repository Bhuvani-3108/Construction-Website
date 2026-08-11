import React, { useEffect, useState } from "react";
import "../../styles/HomePage/WorkPerformance.css";

import img from "../../assets/images/work-performance.jpg";

const WorkPerformance = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = 85;

    const duration = 2000;
    const incrementTime = duration / end;

    const timer = setInterval(() => {
      start += 1;
      setCount(start);

      if (start === end) {
        clearInterval(timer);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="work-performance">
      <div className="work-container">
        <div className="work-performance-wrapper">
          <div className="work-performance-left">
            <div className="section-tag">
              <span>WORK PERFOMANCE</span>

              <div className="line"></div>
            </div>

            <h2>
              We Are Build Strong Building
              <br />
              In Town
            </h2>

            <p className="top-text">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur.
            </p>

            <div className="progress-wrapper">
              <div className="progress-circle">
                <svg>
                  <circle className="bg" cx="70" cy="70" r="58"></circle>

                  <circle
                    className="progress"
                    cx="70"
                    cy="70"
                    r="58"
                    style={{
                      strokeDashoffset: 364 - (364 * count) / 100,
                    }}
                  ></circle>
                </svg>

                <div className="progress-number">{count}%</div>
              </div>

              <div className="progress-content">
                <h3>Satisfied Customer</h3>

                <p>
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco
                  laboris nisi ut aliquip ex ea commodo consequat.
                </p>
              </div>
            </div>
          </div>

          <div className="work-performance-right">
            <div className="image-box">
              <img src={img} alt="work" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkPerformance;