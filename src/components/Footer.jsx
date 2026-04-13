import React from 'react';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-notice">
          Kindly call before visiting the clinic
        </div>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', fontWeight: 400, fontStyle: 'italic' }}>
          Schedule Your Consultation
        </h2>
      </div>

      <div className="footer-grid">
        <div className="footer-col brand">
          <h3>SKIN VEDA <span>CLINICS</span></h3>
          <p className="footer-desc">
            A premium one-stop solution for skin, hair, and aesthetic issues. Led by internationally trained Dermatologist Dr. Sriteja. Award-winning treatments equipped with cutting-edge technology.
          </p>
          <div className="footer-contact-item">
            <Mail size={20} />
            <a href="mailto:skinvedaclinics@gmail.com" style={{ color: 'inherit' }}>
              skinvedaclinics@gmail.com
            </a>
          </div>
          <div className="footer-contact-item">
            <Phone size={20} />
            <div>
              <a href="tel:+917075441202" style={{ color: 'inherit', display: 'block' }}>+91 7075441202</a>
              <a href="tel:07075451202" style={{ color: 'inherit' }}>070754 51202</a>
            </div>
          </div>
        </div>

        <div className="footer-col">
          <h3>Our Locations</h3>
          <div className="footer-contact-item">
            <MapPin size={24} />
            <div>
              <strong style={{ display: 'block', color: 'white', marginBottom: '0.2rem', fontWeight: 400 }}>Kondapur / Gachibowli</strong>
              Camelot Pl, above Vellanki foods, Masjid Banda, Camelot Layout, Gachibowli, Hyderabad, Telangana 500084
            </div>
          </div>
          <div className="footer-contact-item">
            <MapPin size={24} />
            <div>
              <strong style={{ display: 'block', color: 'white', marginBottom: '0.2rem', fontWeight: 400 }}>Sanathnagar</strong>
              2nd floor, FAIRMOUNT FORTUNE ONE, 204, above Max fashion, Czech Colony, Sanath Nagar, Hyderabad, Telangana 500018
            </div>
          </div>
        </div>

        <div className="footer-col" style={{ paddingLeft: '2rem' }}>
          <h3>Services</h3>
          <ul className="footer-links">
            <li><Link to="/skin"><ArrowRight size={14} style={{ display: 'inline', marginRight: '8px', color: 'var(--accent-color)' }}/> Skin Treatments</Link></li>
            <li><Link to="/hair"><ArrowRight size={14} style={{ display: 'inline', marginRight: '8px', color: 'var(--accent-color)' }}/> Hair Solutions</Link></li>
            <li><Link to="/laser"><ArrowRight size={14} style={{ display: 'inline', marginRight: '8px', color: 'var(--accent-color)' }}/> Laser Procedures</Link></li>
            <li><Link to="/aesthetic"><ArrowRight size={14} style={{ display: 'inline', marginRight: '8px', color: 'var(--accent-color)' }}/> Aesthetic & Anti-aging</Link></li>
            <li><Link to="/about"><ArrowRight size={14} style={{ display: 'inline', marginRight: '8px', color: 'var(--accent-color)' }}/> About Dr. Sriteja</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Skin Veda Clinics. Women-Owned Medical Practice. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
