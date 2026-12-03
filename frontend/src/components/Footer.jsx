import React from 'react';
import { NavLink } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <h3 className="footer-heading">
              OurShop<span className="footer-accent-dot">.</span>
            </h3>
            <p className="footer-desc">Premium E-Commerce Platform.</p>
          </div>

          <div className="footer-links">
            <NavLink to="/about" className={({ isActive }) => `footer-link ${isActive ? 'active' : ''}`}>
              About Us
            </NavLink>
            <NavLink to="/return" className={({ isActive }) => `footer-link ${isActive ? 'active' : ''}`}>
              Return Policy
            </NavLink>
            <NavLink to="/disclaimer" className={({ isActive }) => `footer-link ${isActive ? 'active' : ''}`}>
              Disclaimer
            </NavLink>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            <span className="footer-accent-bar" aria-hidden="true" />
            Built for fast, clean shopping.
          </div>
          <div>
            &copy; {new Date().getFullYear()} OurShop. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
