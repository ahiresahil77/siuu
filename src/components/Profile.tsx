import React from "react";

const Profile = () => {
  const profilePic = "https://i.postimg.cc/mDT6bSc3/Whats-App-Image-2025-09-15-at-10-00-30-PM.jpg"; // replace with Postimg link

  return (
    <div className="profile-card">
      <img src={profilePic} alt="Sahil Ahire " className="profile-img" />

      <h1>Hi, I'm Sahil Ahire</h1>
      <p>
       "I am a dedicated developer with a strong passion for building modern, interactive, and user-friendly applications. Skilled in React, TypeScript, Python, Full Stack development, and DBMS, I enjoy exploring new technologies and transforming creative ideas into impactful digital solutions." <br />
        <em>"Building modern, animated, and user-friendly websites that inspire."</em>
      </p>

      <div className="skills">
        <h3>Skills</h3>
        <ul>
          <li>JavaScript</li>
          <li>Python</li>
          <li>React</li>
          <li>DBMS</li>
        </ul>
      </div>
    </div>
  );
};

export default Profile;
