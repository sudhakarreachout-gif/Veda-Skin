import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown, PhoneCall } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const skinServices = [
    "Acne", "Acne scars", "Open pores", "Pigmentation", 
    "Tanning", "Dark circles", "Freckles", "Fungal Infections", 
    "Nail infections", "Moles", "Warts", "Skin Tags", 
    "Keloids", "Psoriasis", "Eczema", "Allergy", 
    "Chemical peels", "Medi-facials", "Bridal Packages"
  ];

  const hairServices = [
    "Hairloss", "Hair thinning", "Alopecia Areata", 
    "Dandruff", "Scalp Micropigmentation", "PRP treatment", 
    "Hair Transplantation"
  ];

  const laserServices = [
    "Laser Hair Removal", "Pigmentation", "Acne Scars", 
    "Skin Tightening", "Tattoo Removal"
  ];

  const aestheticServices = [
    "Anti-wrinkle treatment", "Botox", "Fillers", "Double chin treatment"
  ];

  const toggleMobileMenu = () => setIsMobileOpen(!isMobileOpen);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-top">SKIN VEDA</span>
          <span className="logo-bottom">CLINICS</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="nav-links">
          <li className="nav-item">
            <Link to="/" className="nav-link">Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className="nav-link">About Us</Link>
          </li>
          
          {/* Skin Dropdown */}
          <li className="nav-item">
            <Link to="/skin" className="nav-link">
              Skin <ChevronDown size={14} />
            </Link>
            <div className="dropdown-menu large-menu">
              {skinServices.map((service, idx) => (
                <Link to={`/skin#${service.replace(/\s+/g, '-').toLowerCase()}`} className="dropdown-link" key={idx}>
                  {service}
                </Link>
              ))}
            </div>
          </li>

          {/* Hair Dropdown */}
          <li className="nav-item">
            <Link to="/hair" className="nav-link">
              Hair <ChevronDown size={14} />
            </Link>
            <div className="dropdown-menu">
              {hairServices.map((service, idx) => (
                <Link to={`/hair#${service.replace(/\s+/g, '-').toLowerCase()}`} className="dropdown-link" key={idx}>
                  {service}
                </Link>
              ))}
            </div>
          </li>

          {/* Laser Dropdown */}
          <li className="nav-item">
            <Link to="/laser" className="nav-link">
              Laser <ChevronDown size={14} />
            </Link>
            <div className="dropdown-menu">
              {laserServices.map((service, idx) => (
                <Link to={`/laser#${service.replace(/\s+/g, '-').toLowerCase()}`} className="dropdown-link" key={idx}>
                  {service}
                </Link>
              ))}
            </div>
          </li>

          {/* Aesthetic Dropdown */}
          <li className="nav-item">
            <Link to="/aesthetic" className="nav-link">
              Aesthetic <ChevronDown size={14} />
            </Link>
            <div className="dropdown-menu">
              {aestheticServices.map((service, idx) => (
                <Link to={`/aesthetic#${service.replace(/\s+/g, '-').toLowerCase()}`} className="dropdown-link" key={idx}>
                  {service}
                </Link>
              ))}
            </div>
          </li>

          <li className="nav-item">
            <Link to="/gallery" className="nav-link">Gallery</Link>
          </li>
          <li className="nav-item">
            <Link to="/contact" className="nav-link">Contact Us</Link>
          </li>
        </ul>

        <div className="navbar-actions">
          <a href="tel:+917075441202" className="btn-primary">
            <PhoneCall size={18} /> Book Appointment
          </a>
        </div>

        <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
          {isMobileOpen ? <X /> : <Menu />}
        </button>
      </div>
      
      {/* Mobile menu would go here - simplified for now to ensure we get the core aesthetic right */}
    </nav>
  );
};

export default Navbar;
