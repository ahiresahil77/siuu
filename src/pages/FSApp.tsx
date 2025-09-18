import React from "react";
import { Link } from "react-router-dom";

const FSApp: React.FC = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h2>FS Practical App</h2>
      <p>This is the FS App (Product website from your practicals).</p>
      <Link to="/">⬅ Back to Personal Website</Link>
    </div>
  );
};

export default FSApp;
