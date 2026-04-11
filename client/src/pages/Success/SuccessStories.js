import React from "react";

const SuccessStories = () => {
  return (
    <div className="container mt-5">
      <h2>Success Stories</h2>

      <div className="card p-4 mt-4">
        <h4>Alumni Achievements</h4>

        <p>
          Our alumni continue to achieve great things across industries. 
          Explore inspiring stories from graduates who are making an impact
          around the world.
        </p>

        <div className="mt-4">
          <div className="card p-3 mb-3">
            <h5>John Doe</h5>
            <p>CEO at TechCorp</p>
          </div>

          <div className="card p-3 mb-3">
            <h5>Sarah Lee</h5>
            <p>Data Scientist at Google</p>
          </div>

          <div className="card p-3 mb-3">
            <h5>Michael Smith</h5>
            <p>Founder of StartupX</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessStories;