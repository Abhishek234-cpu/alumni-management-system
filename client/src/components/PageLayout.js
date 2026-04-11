import React from "react";
import "../global.css";

const PageLayout = ({ children }) => (
  <div className="page-container">
    <div className="content-card">
      {children}
    </div>
  </div>
);

export default PageLayout;
