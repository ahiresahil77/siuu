import React from "react";
import { Link } from "react-router-dom";

const Navbar: React.FC = () => {
  const logoUrl = "https://i.postimg.cc/mDT6bSc3/Whats-App-Image-2025-09-15-at-10-00-30-PM.jpg" // <-- replace with your Postimg direct link

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="brand">
          <Link to="/">
            <img src={logoUrl} alt="https://i.postimg.cc/mDT6bSc3/Whats-App-Image-2025-09-15-at-10-00-30-PM.jpg" className="logo-img" />
          </Link>
        </div>
        <nav>
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/portfolio">Portfolio</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
